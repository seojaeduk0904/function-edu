import { connection } from "next/server";

export interface QuizSubmissionPayload {
  studentId: string;
  name: string;
  department: string;
  s1: number;
  s2: number;
  s3: number;
  s4: number;
  s5: number;
  totalScore: number;
  praise1: string;
  praise2: string;
}

export interface QuizCommentEntry {
  department: string;
  name: string;
  totalScore: string | number;
  praise1: string;
  praise2: string;
  createdAt: string;
}

type RawSheetRow = Record<string, unknown>;

function parseScoreValue(value: unknown): number {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) {
      return parsed;
    }
  }
  return 0;
}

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
      const department = String(
        pickField(row, ["department", "dept", "학과", "전공", "Department"]),
      );
      const name = String(
        pickField(row, ["name", "이름", "Name", "작성자"]),
      );
      const totalScore = pickField(row, [
        "totalScore",
        "total_score",
        "score",
        "총점",
        "점수",
        "TotalScore",
        "Score",
      ]);
      const praise1 = String(
        pickField(row, [
          "praise1",
          "praise_1",
          "웹앱 칭찬 코멘트 1",
          "칭찬 코멘트 1",
          "칭찬코멘트1",
          "문제 코멘트",
          "문제코멘트",
          "칭찬 1",
          "칭찬1",
          "comment1",
          "comment",
          "코멘트",
          "Comment",
          "소감",
          "내용",
        ]),
      );
      const praise2 = String(
        pickField(row, [
          "praise2",
          "praise_2",
          "웹앱 칭찬 코멘트 2",
          "칭찬 코멘트 2",
          "칭찬코멘트2",
          "웹앱 코멘트",
          "웹앱코멘트",
          "칭찬 2",
          "칭찬2",
          "comment2",
        ]),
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

      return { department, name, totalScore, praise1, praise2, createdAt };
    })
    .filter(
      (entry) =>
        entry.name !== "" ||
        entry.department !== "" ||
        entry.praise1 !== "" ||
        entry.praise2 !== "",
    );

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

  const studentId =
    typeof body.studentId === "string" ? body.studentId.trim() : "";
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const department =
    typeof body.department === "string" ? body.department.trim() : "";
  const praise1 = typeof body.praise1 === "string" ? body.praise1.trim() : "";
  const praise2 = typeof body.praise2 === "string" ? body.praise2.trim() : "";

  if (!studentId || !name || !department || !praise1 || !praise2) {
    return Response.json(
      {
        error:
          "학과, 학번, 이름, 웹앱 칭찬 코멘트 1, 웹앱 칭찬 코멘트 2를 모두 입력해 주세요.",
      },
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

  const s1 = parseScoreValue(body.s1);
  const s2 = parseScoreValue(body.s2);
  const s3 = parseScoreValue(body.s3);
  const s4 = parseScoreValue(body.s4);
  const s5 = parseScoreValue(body.s5);
  const totalScore =
    typeof body.totalScore === "number" && Number.isFinite(body.totalScore)
      ? body.totalScore
      : s1 + s2 + s3 + s4 + s5;

  const payload: QuizSubmissionPayload = {
    studentId,
    name,
    department,
    s1,
    s2,
    s3,
    s4,
    s5,
    totalScore,
    praise1,
    praise2,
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
