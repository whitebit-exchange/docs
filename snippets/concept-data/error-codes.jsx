// AUTO-GENERATED — do not edit manually.
// Source: data/error-codes.yaml
// Regenerate: node scripts/generate-concept-data.mjs
//
//   import { errorCodes, authErrors, depositStatusCodes, ... } from '/snippets/concept-data/error-codes.jsx'

export const errorCodes = [
  { code: 0, httpStatus: "400 or 422", meaning: "Validation failed", action: "Check the `errors` field for field-level details. Field validation on the main account, sub-account, Mining Pool, Travel Rule and Address Checker endpoints returns HTTP 400; the trade endpoints return HTTP 422 or 400, depending on the endpoint" },
  { code: 1, httpStatus: 422, meaning: "Currency not withdrawable", action: "Verify the asset is enabled for withdrawal via `GET /api/v4/public/assets`" },
  { code: 2, httpStatus: 422, meaning: "Invalid address", action: "Check the withdrawal address format for the target network" },
  { code: 3, httpStatus: 422, meaning: "Amount too small", action: "Check `minAmount` and `minTotal` via `GET /api/v4/public/markets`" },
  { code: 5, httpStatus: 422, meaning: "Not enough balance", action: "Check the available balance before a withdrawal" },
  { code: 6, httpStatus: 422, meaning: "Amount less than or equal to fee", action: "Increase the withdrawal amount to cover the network fee" },
  { code: 9, httpStatus: 422, meaning: "Address unavailable", action: "Cannot withdraw to own deposit address" },
  { code: 10, httpStatus: 422, meaning: "Not enough balance", action: "Check the available balance before placing the order. On a market or stop-market buy order, handle code 10 and code 37 with `errors.amount` the same way" },
  { code: 20, httpStatus: 422, meaning: "Amount held back by a deposit awaiting full network confirmation", action: "Returned on the `amount` field by withdrawals, by WhiteBIT code creation and by transfers from a sub-account to its main account. Wait for the deposit to confirm (status 3 or 7), or send a smaller amount: for a withdrawal, check `POST /api/v4/main-account/withdrawable-balance`; for a sub-account transfer, send at most `main_balance` minus `pending_deposit_amount` from `POST /api/v4/main-account/balance` (sub-account key, with that URL switched on for the key)" },
  { code: 37, httpStatus: 422, meaning: "IOC and post-only conflict or, coming soon, not enough balance for a market or stop-market buy order", action: "`ioc: true` and `postOnly: true` cannot be used together. On a market or stop-market buy order, `errors.amount` reports the balance: check the available balance before placing the order" },
  { code: 51, httpStatus: 422, meaning: "Trading in the market is not allowed", action: "Skip the market and check its status before placing orders there again" },
  { code: 10012, httpStatus: 503, meaning: "Coming soon: the request was not sent", action: "The API did not execute the request. Resend the request with a new nonce after a short delay" },
];

export const authErrors = [
  { message: "ID not provided.", cause: "HTTP 400, code 1. X-TXC-APIKEY header sent with an empty value", resolution: "Send the public API key as the X-TXC-APIKEY value" },
  { message: "Payload not provided.", cause: "HTTP 400, code 2. X-TXC-PAYLOAD header missing or empty", resolution: "Include the base64-encoded request body as X-TXC-PAYLOAD" },
  { message: "Signature not provided.", cause: "HTTP 400, code 3. X-TXC-SIGNATURE header missing or empty", resolution: "Include the hex-encoded HMAC-SHA512 signature of the payload as X-TXC-SIGNATURE" },
  { message: "Nonce must be greater than the previous one.", cause: "HTTP 429, code 0. Without nonceWindow, the nonce is not greater than the last nonce used with this API key", resolution: "Resend the request with a new, higher nonce. This is not a rate limit, so do not back off" },
  { message: "Your nonce is more than 5 seconds lesser than the current nonce.", cause: "HTTP 429, code 0. With nonceWindow set to true, the nonce is more than 5 seconds from the server time", resolution: "Synchronize the system clock and resend the request with the current Unix time in milliseconds as the nonce" },
  { message: "This nonce is already been used.", cause: "HTTP 429, code 0. With nonceWindow set to true, the nonce was already used with this API key", resolution: "Resend the request with a new nonce" },
  { message: "Invalid ip address.", cause: "HTTP 401, code 3. The request came from an IP address that is not on the API key's whitelist. The request switches the API key off at once", resolution: "Route requests through a static IP address on the whitelist, or add every address the server can use (exact addresses only, up to 50 per key). Then re-enable the key in API settings. See IP whitelist violations in Authentication" },
  { message: "This action is unauthorized. Enable your key in API settings.", cause: "HTTP 412, code 2. The API key is switched off: it was disabled in API settings, deactivated after 14 days of inactivity, or switched off by an earlier request from a non-listed IP address (401, code 3). Every request with the key fails, from any IP address, including a listed one", resolution: "Re-enable the key in API settings on the website. After the 14-day deactivation, Reset Sub-Account API Key also switches a sub-account key back on. If the logs show a 401 with code 3 before the first 412, fix the IP whitelist before re-enabling the key" },
  { message: "You don't have permission to use this endpoint. Please contact support for more details", cause: "The account has no access to the endpoint, or to the currency or provider in the request. HTTP 403, code 0, on the fiat deposit, Create new address and Crypto Lending endpoints. HTTP 400, code 0, on POST /api/v4/main-account/withdraw and /withdraw-pay with a fiat ticker: the account has no fiat withdrawal access over the API for the currency", resolution: "Request the access through the account manager or, for Crypto Lending, through the institutional services form. API key settings do not grant it. An API key without access to an endpoint returns a different error: HTTP 401, code 4, This API Key is not authorized to perform this action." },
  { message: "Invalid rawPayload.", cause: "HTTP 400, code 9. X-TXC-PAYLOAD does not decode to the request body serialized as compact JSON (no whitespace, no escaped forward slashes)", resolution: "Serialize the request body as compact JSON and send the base64 encoding of that same string as X-TXC-PAYLOAD. In PHP, call json_encode with JSON_UNESCAPED_SLASHES" },
  { message: "This action is unauthorized.", cause: "HTTP 401, code 0. The X-TXC-APIKEY value does not match an API key. A request without the X-TXC-APIKEY header also returns HTTP 401, with this message or with an empty JSON object, depending on the region", resolution: "Send the X-TXC-APIKEY header with the public API key exactly as shown in API settings" },
  { message: "Unauthorized request.", cause: "Request signed incorrectly", resolution: "Verify the signature creation process" },
  { message: "Nonce not provided.", cause: "HTTP 400, code 6. Missing nonce in request body", resolution: "Include nonce in all requests" },
  { message: "Invalid nonce format. It should be a numeric.", cause: "HTTP 400, code 11. The nonce in the request body is not numeric", resolution: "Send the nonce as a number, such as the current Unix time in milliseconds" },
  { message: "Invalid nonceWindow.", cause: "nonceWindow is not a boolean", resolution: "Set nonceWindow to true or false" },
  { message: "Request not provided.", cause: "HTTP 400, code 7. Missing request path in body", resolution: "Include the request path in all requests" },
  { message: "Invalid request in body.", cause: "HTTP 400, code 8. The request path in the body does not match the endpoint URL", resolution: "Set request to the path of the endpoint called, for example /api/v4/trade-account/balance" },
  { message: "This user is blocked", cause: "HTTP 401, code 1. Using a sub-account key while the sub-account or its main account is blocked", resolution: "Do not retry the request. See Block Sub-Account in the API reference" },
  { message: "The request was not sent. Please retry.", cause: "Coming soon: HTTP 503, code 10012. A temporary failure prevented the API from loading the account behind the API key, so the API did not execute the request", resolution: "Resend the request with a new nonce after a short delay" },
];

export const depositStatusCodes = [
  { code: 27, name: "DEPOSIT_TRAVEL_RULE_FROZEN", meaning: "Deposit frozen — awaiting Travel Rule verification" },
  { code: 28, name: "DEPOSIT_TRAVEL_RULE_FROZEN_PROCESSING", meaning: "Deposit frozen — Travel Rule verification in progress" },
];

export const retryStrategies = [
  { errorType: "Rate limit (429 without a nonce error message)", retry: true, strategy: "Exponential backoff: start at 1s, double on each retry, cap at 30s. Add jitter to avoid thundering herd." },
  { errorType: "Nonce error (429 with a nonce error message)", retry: true, strategy: "Resend at once with a new, higher nonce. Do not back off. If the resends are refused too, stop and check the clock and any other process that uses the same key." },
  { errorType: "Authentication error", retry: false, strategy: "Fix the root cause: check API key validity, signature computation, and header names." },
  { errorType: "Validation error", retry: false, strategy: "Fix the request parameters. Read the `errors` field for field-level feedback. Do not retry the same request." },
  { errorType: "Insufficient balance", retry: false, strategy: "Check the account balance and wait for pending operations to settle before retrying. For a conversion, transfer the source currency to the Trade balance; see [Convert balances](/platform/convert#balances)." },
  { errorType: "Server error (5xx) on a read-only request", retry: true, strategy: "Exponential backoff. If persistent, check platform status." },
  { errorType: "503 with code 10012 (request not sent, coming soon)", retry: true, strategy: "The API did not execute the request, on order creation included. Resend the request with a new nonce after a short delay, and stop after a few attempts." },
  { errorType: "Timeout or server error on order creation", retry: false, strategy: "The exchange may have placed the order. Look the order up by its `clientOrderId` and resend only as described in Order lookup after a lost response on the Client Order ID page." },
  { errorType: "Timeout, server error or confirm code 0 on a conversion", retry: false, strategy: "The conversion may have executed. Follow Results and retries on the Convert page before converting again." },
  { errorType: "Timeout or server error on a transfer between balances", retry: false, strategy: "Transfer between balances takes no idempotency key, and a transfer can still complete after a timeout or a server error. A matching record in Get transfer history means the transfer completed. No record can also mean the transfer is still queued, so repeat the check and do not resend automatically. A transfer that never shows is a manual check." },
  { errorType: "Timeout, server error or 200 on a sub-account transfer", retry: false, strategy: "Sub-Account Transfer takes no idempotency key. A transfer can still complete after a timeout or a server error, and can still fail after a 200. The transfer history shows that the request was received, not that the funds moved. Store a record of each transfer before the call, then read `main` for the ticker with Sub-Account Balances until it shows the transfer, and do not resend while waiting. A transfer that does not show is a manual check." },
  { errorType: "Timeout or server error on a withdrawal", retry: false, strategy: "Look up the stored unique withdrawal ID in the deposit and withdrawal history before sending any new withdrawal request." },
  { errorType: "Timeout or server error on WhiteBIT code creation", retry: false, strategy: "The code may already exist and hold the amount. Look for it in Get account codes before creating another one." },
];
