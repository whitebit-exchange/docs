// AUTO-GENERATED — do not edit manually.
// Source: openapi/private/*.yaml (requestBody + query/path parameters of /api/v4/mining/accounts).
// Regenerate: node scripts/generate-signer-fields.mjs

export const signerFields = [
  {"name":"name","type":"string","required":false,"description":"Optional filter to search for a specific mining account name (exact match)","example":"my_miner_01"},
  {"name":"limit","type":"integer","required":false,"description":"Pagination limit","example":"30","default":100},
  {"name":"offset","type":"integer","required":false,"description":"Pagination offset","example":"0","default":0},
];
