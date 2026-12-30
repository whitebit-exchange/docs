// AUTO-GENERATED — do not edit manually.
// Source: asyncapi/private/orders_executed.yaml
// Regenerate: node scripts/generate-ws-data.mjs
//
// Schema exports (camelCase)  → feed <WsSchemaTable fields={...} />
// Example exports (ex prefix) → feed <WsMessageExample data={...} />
// channelMeta                 → feed <WsAuthBadge>, <WsRateLimits>, and <WsErrorCodes>
//   import { ordersExecutedRequest, channelMeta, exOrdersExecutedRequest } from '/snippets/ws-data/orders_executed.jsx'

// ── Schema field arrays ─────────────────────────────────────────────────────

export const ordersExecutedRequest = [
  { name: "id", type: "integer", required: true, description: "Unique request identifier" },
  { name: "method", type: "string", required: true, description: "Method name. Fixed value: `ordersExecuted_request`." },
  { name: "params", type: "array", required: true, description: "Query parameters tuple:\n- [0] Filter object with market (STRING) and order_types (ARRAY of INTEGER)\n- [1] Offset (INTEGER)\n- [2] Limit (INTEGER, max 100)" },
];

export const ordersExecutedResponse = [
  { name: "id", type: "integer", required: true, description: "Request identifier matching the request" },
  { name: "result", type: "object", required: true, description: "" },
  { name: "error", type: "null", required: true, description: "Error object (null on success)" },
];

export const ordersExecutedSubscribe = [
  { name: "id", type: "integer", required: true, description: "Unique request identifier" },
  { name: "method", type: "string", required: true, description: "Method name. Fixed value: `ordersExecuted_subscribe`." },
  { name: "params", type: "array", required: true, description: "Subscription parameters tuple:\n- [0] Array of market names\n- [1] Filter (0=Limit and Market, 1=Limit, 2=Market)" },
];

export const subscriptionResponse = [
  { name: "id", type: "integer", required: true, description: "Request identifier matching the request" },
  { name: "result", type: "object", required: true, description: "" },
  { name: "error", type: "null", required: true, description: "Error object (null on success)" },
];

export const ordersExecutedUpdate = [
  { name: "id", type: "null", required: true, description: "Update events have null id" },
  { name: "method", type: "string", required: true, description: "Method name. Fixed value: `ordersExecuted_update`." },
  { name: "params", type: "array", required: true, description: "Array containing executed order object" },
];

export const executedOrderObject = [
  { name: "id", type: "integer", description: "Order ID" },
  { name: "ctime", type: "number", description: "Created at in Unix time" },
  { name: "ftime", type: "number", description: "Finished at in Unix time" },
  { name: "mtime", type: "number", description: "Modified at in Unix time" },
  { name: "market", type: "string", description: "Market" },
  { name: "source", type: "string", description: "Order source. Returned only in `ordersExecuted_request` responses; not included in `ordersExecuted_update` events. Values include `web`, `api`, `adl` (Auto-Deleveraging fill), `liquidation` (the account's own position being liquidated), and `normalization` (a system-generated balance normalization order, type `14`); additional internal values may occur. See Identifying liquidation and ADL fills." },
  { name: "type", type: "integer", description: "Order type. See order types table." },
  { name: "side", type: "integer", enum: [1,2], description: "Side: 1=sell, 2=buy/bid" },
  { name: "post_only", type: "boolean", description: "Post only flag" },
  { name: "ioc", type: "boolean", description: "IOC flag" },
  { name: "price", type: "string", description: "Order price" },
  { name: "amount", type: "string", description: "Order size in stock. For spot market (type `2`) and stop-market (type `4`) buy orders, the total in money instead." },
  { name: "left", type: "string", description: "Part of `amount` that is not executed yet, in the same unit as `amount`" },
  { name: "deal_stock", type: "string", description: "Executed stock amount" },
  { name: "deal_money", type: "string", description: "Executed Money amount" },
  { name: "deal_fee", type: "string", description: "Charged fee amount, in the asset given by `fee_asset`: the asset received for spot orders (the base asset on a buy, the quote asset on a sell) and the quote asset for margin orders" },
  { name: "client_order_id", type: "string", description: "Custom client order id. For system-generated orders, both `ordersExecuted_request` responses and `ordersExecuted_update` events return `adl_<order_id>_!` for Auto-Deleveraging (ADL) orders and `liquidation_<order_id>_!` for liquidation orders. Balance normalization orders have an empty client order id." },
  { name: "stp", type: "string", enum: ["no","co","cn","cb"], description: "STP flag: no=No Prevention, co=Cancel Oldest, cn=Cancel Newest, cb=Cancel Both" },
  { name: "status", type: "string", description: "Order status (e.g., FILLED, CANCELED)" },
  { name: "position_side", type: "string", enum: ["LONG","SHORT","BOTH"], description: "Position side - LONG or SHORT or BOTH" },
  { name: "rpi", type: "boolean", description: "Indicates Retail Price Improvement (RPI) mode for the order." },
  { name: "retail", type: "boolean", description: "Retail-source taker flag. Present when the order was placed with `retail=true`. See Retail flag." },
  { name: "reduce_only", type: "boolean", description: "Reduce-only flag. When `true`, the order could only reduce or close an existing position. See reduce-only." },
  { name: "fee_asset", type: "string", description: "Fee asset type" },
];

export const unsubscribeRequest = [
  { name: "id", type: "integer", required: true, description: "Unique request identifier" },
  { name: "method", type: "string", required: true, description: "Method name. Fixed value: `ordersExecuted_unsubscribe`." },
  { name: "params", type: "array", required: true, description: "Empty array for unsubscribe" },
];

// ── Tuple field arrays ──────────────────────────────────────────────────────

export const ordersExecutedRequestParamsTupleFields = [
  { index: 0, field: "filter", type: "object", description: "Filter object", required: true },
  { index: 1, field: "offset", type: "integer", description: "Offset for pagination", required: true, example: "0" },
  { index: 2, field: "limit", type: "integer", description: "Limit (maximum 100)", required: true, example: "30" },
];

export const ordersExecutedSubscribeParamsTupleFields = [
  { index: 0, field: "markets", type: "array", description: "Array of markets to subscribe to", required: true },
  { index: 1, field: "filter", type: "integer", description: "Filter: 0=Limit and Market, 1=Limit only, 2=Market only", required: true, example: "0", enum: [0,1,2] },
];

// ── Channel operations ──────────────────────────────────────────────────────

export const channelOperations = [
  { name: "Query", send: "ordersExecuted_request", receive: "List of executed orders", push: null },
  { name: "Subscribe", send: "ordersExecuted_subscribe", receive: "Confirmation (status: success)", push: "ordersExecuted_update — real-time executed orders update" },
  { name: "Unsubscribe", send: "ordersExecuted_unsubscribe", receive: "Confirmation (status: success)", push: null },
];

// ── Channel metadata ────────────────────────────────────────────────────────

export const channelMeta = {
  "authRequired": true,
  "rateLimits": {
    "connectionsPerMinute": 1000,
    "requestsPer10Seconds": 12000
  },
  "errorCodes": "standard"
};

// ── Message examples ────────────────────────────────────────────────────────

export const exOrdersExecutedRequest = {
  "id": 11,
  "method": "ordersExecuted_request",
  "params": [
    {
      "market": "BTC_USDT",
      "order_types": [
        1,
        2
      ]
    },
    0,
    30
  ]
};

export const exOrdersExecutedResponse = {
  "id": 11,
  "result": {
    "limit": 100,
    "offset": 0,
    "records": [
      {
        "id": 1212266594338,
        "ctime": 1738230617.886706,
        "ftime": 1738230617.886706,
        "market": "BTC_USDT",
        "source": "web",
        "type": 2,
        "side": 1,
        "post_only": false,
        "ioc": false,
        "price": "0",
        "amount": "1",
        "deal_stock": "1",
        "deal_money": "105366.06693468",
        "deal_fee": "10.536606693468",
        "client_order_id": "",
        "status": "FILLED",
        "fee_asset": "USDT",
        "rpi": false,
        "retail": false,
        "reduce_only": false
      }
    ]
  },
  "error": null
};

export const exOrdersExecutedSubscribe = {
  "id": 12,
  "method": "ordersExecuted_subscribe",
  "params": [
    [
      "BTC_USDT",
      "ETH_BTC"
    ],
    0
  ]
};

export const exOrdersExecutedSubscribeResponse = {
  "id": 12,
  "result": {
    "status": "success"
  },
  "error": null
};

export const exOrdersExecutedUpdate = {
  "id": null,
  "method": "ordersExecuted_update",
  "params": [
    {
      "id": 1212907216814,
      "market": "ETH_BTC",
      "type": 1,
      "side": 2,
      "post_only": false,
      "ioc": false,
      "ctime": 1738251046.720398,
      "mtime": 1738251048.442846,
      "price": "0.030832",
      "amount": "1",
      "left": "0",
      "deal_stock": "1",
      "deal_money": "0.030832",
      "deal_fee": "0.001",
      "client_order_id": "",
      "stp": "no",
      "status": "FILLED",
      "position_side": "LONG",
      "rpi": true,
      "retail": false,
      "reduce_only": false
    }
  ]
};

export const exOrdersExecutedUnsubscribe = {
  "id": 13,
  "method": "ordersExecuted_unsubscribe",
  "params": []
};

export const exOrdersExecutedUnsubscribeResponse = {
  "id": 13,
  "result": {
    "status": "success"
  },
  "error": null
};
