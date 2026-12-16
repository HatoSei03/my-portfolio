#!/usr/bin/env bash
# Lighthouse (default mobile emulation: simulated slow 4G, 4x CPU slowdown) for each mode; writes src/data/lighthouse.json
# Usage: CHROME_PATH=... scripts/lighthouse.sh [baseUrl]
set -euo pipefail
BASE=${1:-http://127.0.0.1:4321/my_portfolio/}
mkdir -p /tmp/lh
for pg in "" reviewer/ explorer/ low-carbon/ design-notes/; do
  n=$(echo "${pg:-gate}" | tr -d /)
  npx lighthouse "$BASE$pg" --quiet --chrome-flags="--headless=new --no-sandbox" \
    --only-categories=performance,accessibility,best-practices --output=json --output-path="/tmp/lh/$n.json" >/dev/null 2>&1
done
python3 -I - <<'PY'
import json, glob, os, datetime
out = {"measuredAt": datetime.datetime.utcnow().isoformat() + "Z", "preset": "Lighthouse default mobile emulation (simulated slow 4G, 4x CPU slowdown), headless Chromium", "pages": {}}
for f in sorted(glob.glob("/tmp/lh/*.json")):
    d = json.load(open(f)); a = d["audits"]
    out["lighthouseVersion"] = d["lighthouseVersion"]
    out["pages"][os.path.basename(f)[:-5]] = {
        **{k: round(v["score"] * 100) for k, v in d["categories"].items()},
        "LCP": a["largest-contentful-paint"]["displayValue"], "TBT": a["total-blocking-time"]["displayValue"], "CLS": a["cumulative-layout-shift"]["displayValue"],
    }
json.dump(out, open("src/data/lighthouse.json", "w"), indent=1)
print(json.dumps(out["pages"], indent=1))
PY
