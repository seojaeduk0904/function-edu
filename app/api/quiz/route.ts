import { connection } from "next/server";

export interface QuizSubmissionPayload {
  name: string;
  q1: string;
  q2: string;
  q3: string;
  q4: string;
  q5: string;
  score: number;
  comment: string;
}

export interface QuizCommentEntry {
  name: string;
  score: string | number;
  comment: string;
  createdAt: string;
}

type RawSheetRow = Record<string, unknown>;

function pickField(row: RawSheetRow, keys: string[]): string | number {
  for (const key of keys) {
    const value = row[key];
    if (value !== undefined && value !== null && String(value).trim() !== "") {
      return typeof value === "number" ? value : String(value).trim();
    }
  }
  return "";
}

function extractRows(data: unknown): RawSheetRow[] {
  if (Array.isArray(data)) {
    return data.filter(
      (item): item is RawSheetRow => typeof item === "object" && item !== null,
    );
  }
  if (typeof data === "object" && data !== null) {
    const record = data as Record<string, unknown>;
    const candidate = record.data ?? record.rows ?? record.items ?? record.values;
    if (Array.isArray(candidate)) {
      return candidate.filter(
        (item): item is RawSheetRow =>
          typeof item === "object" && item !== null,
      );
    }
  }
  return [];
}

function normalizeComments(rawRows: RawSheetRow[]): QuizCommentEntry[] {
  const entries = rawRows
    .map((row): QuizCommentEntry => {
      const name = String(
        pickField(row, ["name", "이름", "Name", "작성자"]),
      );
      const score = pickField(row, ["score", "점수", "Score"]);
      const comment = String(
        pickField(row, ["comment", "코멘트", "Comment", "소감", "내용"]),
      );
      const createdAt = String(
        pickField(row, [
          "timestamp",
          "createdAt",
          "created_at",
          "date",
          "time",
          "작성 시각",
          "작성시각",
          "타임스탬프",
          "일시",
          "Timestamp",
          "Date",
        ]),
      );

      return { name, score, comment, createdAt };
    })
    .filter((entry) => entry.name !== "" || entry.comment !== "");

  const hasSortableTimestamps = entries.some(
    (entry) => entry.createdAt !== "" && !Number.isNaN(Date.parse(entry.createdAt)),
  );

  if (hasSortableTimestamps) {
    return entries
      .map((entry, idx) => ({
        entry,
        idx,
        timeMs: Date.parse(entry.createdAt),
      }))
      .sort((a, b) => {
        const aValid = !Number.isNaN(a.timeMs);
        const bValid = !Number.isNaN(b.timeMs);
        if (aValid && bValid && a.timeMs !== b.timeMs) {
          return b.timeMs - a.timeMs;
        }
        if (aValid !== bValid) {
          return aValid ? -1 : 1;
        }
        return b.idx - a.idx;
      })
      .map((item) => item.entry);
  }

  return [...entries].reverse();
}

export async function GET() {
  await connection();

  const sheetUrl = process.env.SHEET_URL;
  if (!sheetUrl) {
    return Response.json(
      { error: "SHEET_URL 환경 변수가 설정되지 않았습니다." },
      { status: 500 },
    );
  }

  try {
    const upstreamRes = await fetch(sheetUrl, {
      method: "GET",
      cache: "no-store",
      redirect: "follow",
    });

    if (!upstreamRes.ok) {
      return Response.json(
        { error: "구글 시트에서 코멘트를 불러오지 못했습니다." },
        { status: 502 },
      );
    }

    const rawText = await upstreamRes.text();
    let parsed: unknown;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      return Response.json(
        { error: "구글 시트 응답 형식을 해석할 수 없습니다." },
        { status: 502 },
      );
    }

    const comments = normalizeComments(extractRows(parsed));
    return Response.json({ comments }, { status: 200 });
  } catch {
    return Response.json(
      { error: "구글 시트 서버와 통신하는 중 오류가 발생했습니다." },
      { status: 502 },
    );
  }
}

export async function POST(request: Request) {
  let body: Partial<QuizSubmissionPayload>;
  try {
    body = (await request.json()) as Partial<QuizSubmissionPayload>;
  } catch {
    return Response.json(
      { error: "올바른 JSON 요청이 아닙니다." },
      { status: 400 },
    );
  }

  const trimmedName = typeof body.name === "string" ? body.name.trim() : "";
  if (!trimmedName) {
    return Response.json(
      { error: "이름을 입력해 주세요." },
      { status: 400 },
    );
  }

  const sheetUrl = process.env.SHEET_URL;
  if (!sheetUrl) {
    return Response.json(
      { error: "SHEET_URL 환경 변수가 설정되지 않았습니다." },
      { status: 500 },
    );
  }

  const payload: QuizSubmissionPayload = {
    name: trimmedName,
    q1: typeof body.q1 === "string" ? body.q1 : "",
    q2: typeof body.q2 === "string" ? body.q2 : "",
    q3: typeof body.q3 === "string" ? body.q3 : "",
    q4: typeof body.q4 === "string" ? body.q4 : "",
    q5: typeof body.q5 === "string" ? body.q5 : "",
    score: typeof body.score === "number" && Number.isFinite(body.score) ? body.score : 0,
    comment: typeof body.comment === "string" ? body.comment.trim() : "",
  };

  try {
    const upstreamRes = await fetch(sheetUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      redirect: "follow",
      cache: "no-store",
    });

    const rawText = await upstreamRes.text();
    if (!upstreamRes.ok) {
      return Response.json(
        { error: "구글 시트에 결과를 저장하지 못했습니다." },
        { status: 502 },
      );
    }

    try {
      const parsed = JSON.parse(rawText) as Record<string, unknown>;
      if (
        parsed.ok === false ||
        parsed.result === "error" ||
        parsed.status === "error"
      ) {
        return Response.json(
          {
            error:
              typeof parsed.message === "string"
                ? parsed.message
                : "구글 시트 저장 중 오류가 발생했습니다.",
          },
          { status: 502 },
        );
      }
    } catch {
      // Some Apps Script deployments return plain text such as "Success"
    }

    return Response.json({ ok: true }, { status: 200 });
  } catch {
    return Response.json(
      { error: "구글 시트 서버로 전송하는 중 오류가 발생했습니다." },
      { status: 502 },
    );
  }
}
