#!/bin/sh
set -eu

timeout_seconds=10
elapsed=0

while [ "$elapsed" -lt "$timeout_seconds" ]; do
    synchronized="$(timedatectl show -p NTPSynchronized --value 2>/dev/null || true)"
    if [ "$synchronized" = "yes" ]; then
        exit 0
    fi

    sleep 1
    elapsed=$((elapsed + 1))
done

echo "NTP did not synchronize within ${timeout_seconds}s; starting bell anyway." >&2
exit 0
