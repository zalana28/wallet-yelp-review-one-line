# Notes

Competition: `u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd`
Repo: `zalana28/wallet-yelp-review-one-line`
Title: One Star: A Wallet Reviews Its Owner

## The line (184 characters, 33 words; limit 199)

> ★☆☆☆☆ Owner taps me at 2:14 a.m. for limited-edition sneakers, still pays for a gym he last visited in March, and calls $0.37 in round-ups 'my savings plan.' Would not be opened again.

## Why this line

Three wallet-only specifics stack the complaint: a timestamped 2:14 a.m.
impulse tap, an untouched gym subscription with a last-visit month, and
round-up savings quoted to the cent. The closer twists Yelp's "would not
visit again" into "would not be opened again" — the one verdict only a
wallet can give.

## Verification

- `node main.ts` run twice with different `OUTPUT_DIR` values; outputs
  byte-identical (`cmp` clean).
- Built-in validation in `main.ts`: single line, ≤199 chars, five-glyph
  star rating, no double spaces, ends with a full stop.
