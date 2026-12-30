// AUTO-GENERATED — do not edit manually.
// Source: data/rate-limits.yaml
// Regenerate: node scripts/generate-concept-data.mjs
//
//   import { scopeLimits, endpointLimits, exceededBehavior, ... } from '/snippets/concept-data/rate-limits.jsx'

export const scopeLimits = [
  { scope: "/api/v4/public/*", limit: 20000, period: "10 sec", enforcement: "per IP address" },
  { scope: "/api/v4/trade-account/*", limit: 12000, period: "10 sec", enforcement: "per IP address" },
  { scope: "/api/v4/main-account/*", limit: 1000, period: "10 sec", enforcement: "per IP address" },
];

export const endpointLimits = [
  { endpoint: "GET /api/v4/public/markets", method: "GET", limit: 2000 },
  { endpoint: "GET /api/v4/public/ticker", method: "GET", limit: 2000 },
  { endpoint: "GET /api/v4/public/orderbook/{market}", method: "GET", limit: 600 },
  { endpoint: "POST /api/v4/trade-account/balance", method: "POST", limit: 12000 },
  { endpoint: "POST /api/v4/order/new", method: "POST", limit: 10000 },
  { endpoint: "POST /api/v4/order/market", method: "POST", limit: 10000 },
  { endpoint: "POST /api/v4/order/bulk", method: "POST", limit: 10000 },
  { endpoint: "POST /api/v4/order/cancel", method: "POST", limit: 10000 },
  { endpoint: "POST /api/v4/order/modify", method: "POST", limit: 10000 },
  { endpoint: "POST /api/v4/order/kill-switch", method: "POST", limit: 10000 },
  { endpoint: "POST /api/v4/collateral-account/balance", method: "POST", limit: 12000 },
  { endpoint: "POST /api/v4/order/collateral/limit", method: "POST", limit: 10000 },
  { endpoint: "POST /api/v4/order/collateral/bulk", method: "POST", limit: 10000 },
  { endpoint: "POST /api/v4/main-account/history", method: "POST", limit: 200 },
];

export const exceededBehavior = {
  httpStatus: 429,
  message: "Too Many Requests",
  behavior: "Requests are rejected — not queued",
  escalation: "Repeated 429 responses may result in temporary IP or key restrictions",
};

export const backoff = {
  strategy: "exponential",
  initialSeconds: 1,
  multiplier: 2,
  capSeconds: 30,
  jitter: true,
};

export const httpStatusCodes = [
  { status: 200, meaning: "Success" },
  { status: 400, meaning: "Bad request — invalid parameters" },
  { status: 401, meaning: "Unauthorized — missing or invalid authentication, a request from an IP address outside the API key's whitelist (code 3), or an API key without access to the endpoint (code 4)" },
  { status: 403, meaning: "Forbidden — the account has no access to the private endpoint, or to the currency or provider in the request. API key settings do not grant this access" },
  { status: 404, meaning: "Not found — the endpoint or the requested resource does not exist, or the endpoint is not available to the account or region" },
  { status: 412, meaning: "Precondition failed — the API key is switched off (code 2), or two-factor authentication is required (code 1). A key switched off by a request from a non-listed IP address (401, code 3) returns 412 on every later request until it is re-enabled in API settings" },
  { status: 422, meaning: "Unprocessable — the request failed validation or a business rule; check the code, message and errors fields, any of which can be absent" },
  { status: 423, meaning: "Locked — a previous request of the account to the same endpoint is still in progress; retry after it completes" },
  { status: 429, meaning: "Too Many Requests — rate limit exceeded or nonce error; check the message field for details" },
  { status: 451, meaning: "Unavailable for legal reasons — the currency, the feature or the action is not available to the account, usually because of its region or country. The endpoint page describes the case" },
  { status: 453, meaning: "Order type or flag not available — the region of the account does not offer it, or the market is not fully listed yet" },
  { status: 500, meaning: "Internal server error — retry with backoff only on a read-only request. On order placement, look the order up by clientOrderId before resending. A transfer can still complete after the error, so do not resend a transfer automatically, and follow the transfer rows in Retry strategy by error type on the Rate Limits page" },
  { status: 503, meaning: "Service unavailable — coming soon on private endpoints: code 10012 (The request was not sent. Please retry.) means the API did not execute the request, so resend the request with a new nonce after a short delay. Handle any other 503 as a 500" },
];
