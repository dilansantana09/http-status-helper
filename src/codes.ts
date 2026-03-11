export type StatusCategory =
  | "informational"
  | "success"
  | "redirect"
  | "client-error"
  | "server-error";

export interface StatusInfo {
  code: number;
  message: string;
  category: StatusCategory;
}

export const STATUS_CODES: Record<number, StatusInfo> = {
  // 1xx Informational
  100: { code: 100, message: "Continue", category: "informational" },
  101: { code: 101, message: "Switching Protocols", category: "informational" },
  102: { code: 102, message: "Processing", category: "informational" },
  103: { code: 103, message: "Early Hints", category: "informational" },

  // 2xx Success
  200: { code: 200, message: "OK", category: "success" },
  201: { code: 201, message: "Created", category: "success" },
  202: { code: 202, message: "Accepted", category: "success" },
  203: {
    code: 203,
    message: "Non-Authoritative Information",
    category: "success",
  },
  204: { code: 204, message: "No Content", category: "success" },
  205: { code: 205, message: "Reset Content", category: "success" },
  206: { code: 206, message: "Partial Content", category: "success" },
  207: { code: 207, message: "Multi-Status", category: "success" },
  208: { code: 208, message: "Already Reported", category: "success" },
  226: { code: 226, message: "IM Used", category: "success" },

  // 3xx Redirection
  300: { code: 300, message: "Multiple Choices", category: "redirect" },
  301: { code: 301, message: "Moved Permanently", category: "redirect" },
  302: { code: 302, message: "Found", category: "redirect" },
  303: { code: 303, message: "See Other", category: "redirect" },
  304: { code: 304, message: "Not Modified", category: "redirect" },
  305: { code: 305, message: "Use Proxy", category: "redirect" },
  307: { code: 307, message: "Temporary Redirect", category: "redirect" },
  308: { code: 308, message: "Permanent Redirect", category: "redirect" },

  // 4xx Client Error
  400: { code: 400, message: "Bad Request", category: "client-error" },
  401: { code: 401, message: "Unauthorized", category: "client-error" },
  402: { code: 402, message: "Payment Required", category: "client-error" },
  403: { code: 403, message: "Forbidden", category: "client-error" },
  404: { code: 404, message: "Not Found", category: "client-error" },
  405: { code: 405, message: "Method Not Allowed", category: "client-error" },
  406: { code: 406, message: "Not Acceptable", category: "client-error" },
  407: {
    code: 407,
    message: "Proxy Authentication Required",
    category: "client-error",
  },
  408: { code: 408, message: "Request Timeout", category: "client-error" },
  409: { code: 409, message: "Conflict", category: "client-error" },
  410: { code: 410, message: "Gone", category: "client-error" },
  411: { code: 411, message: "Length Required", category: "client-error" },
  412: {
    code: 412,
    message: "Precondition Failed",
    category: "client-error",
  },
  413: { code: 413, message: "Payload Too Large", category: "client-error" },
  414: { code: 414, message: "URI Too Long", category: "client-error" },
  415: {
    code: 415,
    message: "Unsupported Media Type",
    category: "client-error",
  },
  416: {
    code: 416,
    message: "Range Not Satisfiable",
    category: "client-error",
  },
  417: {
    code: 417,
    message: "Expectation Failed",
    category: "client-error",
  },
  418: { code: 418, message: "I'm a teapot", category: "client-error" },
  421: {
    code: 421,
    message: "Misdirected Request",
    category: "client-error",
  },
  422: {
    code: 422,
    message: "Unprocessable Entity",
    category: "client-error",
  },
  423: { code: 423, message: "Locked", category: "client-error" },
  424: {
    code: 424,
    message: "Failed Dependency",
    category: "client-error",
  },
  425: { code: 425, message: "Too Early", category: "client-error" },
  426: { code: 426, message: "Upgrade Required", category: "client-error" },
  428: {
    code: 428,
    message: "Precondition Required",
    category: "client-error",
  },
  429: { code: 429, message: "Too Many Requests", category: "client-error" },
  431: {
    code: 431,
    message: "Request Header Fields Too Large",
    category: "client-error",
  },
  451: {
    code: 451,
    message: "Unavailable For Legal Reasons",
    category: "client-error",
  },

  // 5xx Server Error
  500: {
    code: 500,
    message: "Internal Server Error",
    category: "server-error",
  },
  501: { code: 501, message: "Not Implemented", category: "server-error" },
  502: { code: 502, message: "Bad Gateway", category: "server-error" },
  503: { code: 503, message: "Service Unavailable", category: "server-error" },
  504: { code: 504, message: "Gateway Timeout", category: "server-error" },
  505: {
    code: 505,
    message: "HTTP Version Not Supported",
    category: "server-error",
  },
  506: {
    code: 506,
    message: "Variant Also Negotiates",
    category: "server-error",
  },
  507: {
    code: 507,
    message: "Insufficient Storage",
    category: "server-error",
  },
  508: { code: 508, message: "Loop Detected", category: "server-error" },
  510: { code: 510, message: "Not Extended", category: "server-error" },
  511: {
    code: 511,
    message: "Network Authentication Required",
    category: "server-error",
  },
};
