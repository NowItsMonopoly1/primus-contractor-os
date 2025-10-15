# Primus Scoring (v1)
SCORE = 0.35·Z(vol24h) + 0.25·Z(pnl7d) + 0.15·Z(alpha) + 0.10·Z(consistency) + 0.07·Z(velocity) + 0.05·Z(efficiency) + 0.03·(1 - entropy)
- Z() is z-score standardization vs rolling window.
- Transparent, tunable; future versions may learn weights via Bayesian optimization.
- Filters: vol24h >= $5M, confidence >= 0.7 (model TBD).
- See API_OVERVIEW.md for endpoints.
