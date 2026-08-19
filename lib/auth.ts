import { NextRequest } from "next/server";

/**
 * Confirms the request carries the shared secret issued to the AI社員 orchestrator
 * (the Claude Code Routine). Only that caller should ever reach these publish endpoints.
 */
export function assertAuthorized(req: NextRequest): void {
  const expected = process.env.AI_EMPLOYEE_API_SECRET;
  if (!expected) {
    throw new Error("AI_EMPLOYEE_API_SECRET is not configured on the server");
  }
  const header = req.headers.get("authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (token !== expected) {
    throw new UnauthorizedError();
  }
}

export class UnauthorizedError extends Error {
  constructor() {
    super("Unauthorized");
    this.name = "UnauthorizedError";
  }
}
