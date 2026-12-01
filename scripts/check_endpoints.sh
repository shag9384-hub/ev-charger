#!/bin/bash
set -u
cd /workspace/ev-charger
export PATH=/workspace/.libs/node22/bin:$PATH
export NEXT_DIST_DIR=${NEXT_DIST_DIR:-.next}
npx next start -p 3102 > /tmp/evserver3.log 2>&1 &
SRV=$!
sleep 12
B=http://localhost:3102
for p in / /region/seoul /region/seoul/gangnam-gu /station/gangnam-gu-koekseu /theme/fast /guide /ads.txt /sitemap.xml /robots.txt; do
  printf '%-45s %s\n' "$p" "$(curl -s -o /dev/null -w '%{http_code} %{content_type}' $B$p)"
done
echo '--- ads.txt'
curl -s $B/ads.txt
echo '--- robots'
curl -s $B/robots.txt
echo '--- sitemap head'
curl -s $B/sitemap.xml | head -c 400
echo
echo "--- sitemap urls: $(curl -s $B/sitemap.xml | grep -o '<loc>' | wc -l)"
echo '--- home head markers'
curl -s $B/ | grep -o '<meta name="google-adsense-account"[^>]*>' | head -1
curl -s $B/ | grep -o 'adsbygoogle.js?client=[^"]*' | head -1
curl -s $B/ | grep -o '<link rel="canonical"[^>]*>' | head -1
curl -s $B/ | grep -o '<title>[^<]*</title>' | head -1
kill $SRV 2>/dev/null
wait $SRV 2>/dev/null
echo DONE
