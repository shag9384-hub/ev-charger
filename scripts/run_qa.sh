#!/bin/bash
set -u
cd /workspace/ev-charger
export PATH=/workspace/.libs/node22/bin:$PATH
export NEXT_DIST_DIR=${NEXT_DIST_DIR:-.next}
export LD_LIBRARY_PATH=/workspace/.libs/chromelibs/usr/lib/x86_64-linux-gnu:/workspace/.libs/chromelibs/lib/x86_64-linux-gnu:${LD_LIBRARY_PATH:-}
npx next start -p 3100 > /tmp/evserver.log 2>&1 &
SRV=$!
sleep 12
curl -s -o /dev/null -w 'home %{http_code}\n' http://localhost:3100/
QA_BASE=http://localhost:3100 python3 /workspace/ev-charger/scripts/qa.py "$@"
STATUS=$?
kill $SRV 2>/dev/null
wait $SRV 2>/dev/null
echo "QA_EXIT $STATUS"
