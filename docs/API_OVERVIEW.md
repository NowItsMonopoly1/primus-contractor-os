# API Overview
GET /api/wallets/active        -> latest ranked wallets (cached ~60s)
POST /api/wallets/narrative    -> {wallets:[...]} => {narrative:string}
GET /api/cron/score            -> internal recompute (requires Authorization: Bearer <PRIMUS_INTERNAL_TOKEN>)
