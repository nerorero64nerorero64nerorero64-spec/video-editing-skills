#!/usr/bin/env bash
L=/mnt/project-files/MASTER_VIDEO_EDITING_LIBRARY
: > results.tsv
while IFS=$'\t' read -r id desc cmd; do
  c=${cmd//LUTDIR/$L/04_color/luts}; c=${c//SFXDIR/$L/05_audio/sfx}; c=${c//TOOLDIR/$L/09_code/tools}; c=${c//FONTDIR/$L/07_fonts}
  printf '%s\n' "$c" > "cmd_$id.sh"
  out=$(bash "cmd_$id.sh" 2>&1 </dev/null); rc=$?
  [ $rc -eq 0 ] && st=PASS || st=FAIL
  printf "%s\t%s\t%s\n" "$id" "$st" "$(echo "$out" | tail -1 | cut -c1-110)" >> results.tsv
done < tests.tsv
