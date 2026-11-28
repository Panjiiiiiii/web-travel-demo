#!/usr/bin/env bash
# Mobile Lighthouse for a list of URLs. Usage: scripts/lighthouse.sh <base-url> [paths...]
set -euo pipefail
BASE="${1%/}"; shift
PATHS=("${@:-/}")
export CHROME_PATH="${CHROME_PATH:-/opt/pw-browsers/chromium}"
OUT="${LH_OUT:-.lighthouse}"; mkdir -p "$OUT"
for p in "${PATHS[@]}"; do
  name=$(echo "$p" | sed 's#/#_#g'); [ "$name" = "_" ] && name=home
  pnpm dlx lighthouse@13.6.0 "$BASE$p" --quiet --form-factor=mobile \
    --chrome-flags="--headless=new --no-sandbox" --output=json --output-path="$OUT/$name.json" >/dev/null 2>&1 || true
  node -e '
    const r=require(process.argv[1]); const c=r.categories, a=r.audits;
    const s=k=>Math.round(c[k].score*100);
    console.log(`${process.argv[2].padEnd(48)} Perf ${s("performance")}  A11y ${s("accessibility")}  BP ${s("best-practices")}  SEO ${s("seo")}  LCP ${a["largest-contentful-paint"].displayValue}  CLS ${a["cumulative-layout-shift"].displayValue}`);
    const fails=Object.values(a).filter(x=>x.score!==null&&x.score<0.9&&x.scoreDisplayMode==="binary").map(x=>x.id);
    if(fails.length) console.log("   failing:", fails.join(", "));
  ' "$PWD/$OUT/$name.json" "$p"
done
