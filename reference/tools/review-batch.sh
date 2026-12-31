set -e
for name in "$@"; do
 PASS=v2-after-face FACE=1 OUTFITS=1 node reference/tools/character-study.mjs "$name"
 PASS=v2-after OUTFITS=1 node reference/tools/character-study.mjs "$name"
 python3 reference/tools/review-feed.py
done
