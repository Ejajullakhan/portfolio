import { processContactRequest } from "../server/contact.js";

type VercelRequest = {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
};

type VercelResponse = {
  status: (code: number) => VercelResponse;
  json: (body: unknown) => void;
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body || "{}");
    } catch {
      res.status(400).json({ ok: false, error: "Please send valid form data." });
      return;
    }
  }
  try {
    const result = await processContactRequest(
      req.method,
      (body ?? {}) as Record<string, unknown>,
      req.headers ?? {},
    );
    res.status(result.status).json(result.body);
  } catch (error) {
    // Log only the runtime error details. Never log request bodies or environment variables.
    console.error("Contact API invocation failed", {
      name: error instanceof Error ? error.name : "UnknownError",
      message: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : undefined,
    });
    res.status(500).json({ ok: false, error: "The message could not be delivered right now." });
  }
}
