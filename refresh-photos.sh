#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
refresh() {
  local name="$1" id="$2" tmp
  tmp=$(mktemp)
  if curl -fLsS --retry 2 --connect-timeout 15 "https://images.pexels.com/photos/$id/pexels-photo-$id.jpeg?auto=compress&cs=tinysrgb&w=1600" -o "$tmp" && sips -s format png "$tmp" --out "assets/demo/$name.new.png" >/dev/null; then
    mv "assets/demo/$name.new.png" "assets/demo/$name.png"
    echo "Updated $name"
  else
    rm -f "$tmp" "assets/demo/$name.new.png"
    echo "Could not update $name; kept existing photo" >&2
    return 1
  fi
  rm -f "$tmp"
}
failed=0
refresh food 6995247 || failed=1
refresh garden 12025139 || failed=1
refresh clothes 6995047 || failed=1
exit "$failed"
