import { STATUS_CODES, type StatusInfo } from "./codes.js";

export type { StatusCategory, StatusInfo } from "./codes.js";
export { STATUS_CODES } from "./codes.js";

function normalizeCode(code: number): number | undefined {
  if (!Number.isInteger(code) || code < 100 || code > 599) {
    return undefined;
  }

  return code;
}

export function getStatus(code: number): StatusInfo | undefined {
  const normalized = normalizeCode(code);
  if (normalized === undefined) {
    return undefined;
  }

  return STATUS_CODES[normalized];
}

export function isSuccess(code: number): boolean {
  return getStatus(code)?.category === "success";
}

export function isClientError(code: number): boolean {
  return getStatus(code)?.category === "client-error";
}

export function isServerError(code: number): boolean {
  return getStatus(code)?.category === "server-error";
}

export function isRedirect(code: number): boolean {
  return getStatus(code)?.category === "redirect";
}

export function describe(code: number): string | undefined {
  const status = getStatus(code);
  if (status === undefined) {
    return undefined;
  }

  return `${status.code} ${status.message}`;
}
