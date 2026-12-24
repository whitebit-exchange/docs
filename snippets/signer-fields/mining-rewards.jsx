// AUTO-GENERATED — do not edit manually.
// Source: openapi/private/*.yaml (requestBody + query/path parameters of /api/v4/mining/rewards).
// Regenerate: node scripts/generate-signer-fields.mjs

export const signerFields = [
  {"name":"account","type":"string","required":false,"description":"Mining pool account","example":"miner123"},
  {"name":"from","type":"integer","required":false,"description":"Start of the range by the time WhiteBIT recorded the reward, as a Unix timestamp in seconds, exclusive. Requires to (without it: HTTP 400) and must not exceed it.","example":"1767225600"},
  {"name":"to","type":"integer","required":false,"description":"End of the range, as a Unix timestamp in seconds, exclusive. Requires from (without it: HTTP 400) and must not exceed the current time.","example":"1767398400"},
  {"name":"payoutTimeFrom","type":"integer","required":false,"description":"Start of the payout time range (payoutTime), as a Unix timestamp in seconds, inclusive. The value ranges from 0 to the current time and must not exceed payoutTimeTo.","example":"1767225600"},
  {"name":"payoutTimeTo","type":"integer","required":false,"description":"End of the payout time range, as a Unix timestamp in seconds, inclusive. The value ranges from 0 to the current time.","example":"1769903999"},
  {"name":"limit","type":"integer","required":false,"example":"30","default":100},
  {"name":"offset","type":"integer","required":false,"example":"0","default":0},
];
