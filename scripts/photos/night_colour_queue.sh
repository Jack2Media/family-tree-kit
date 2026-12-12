#!/bin/zsh
# Night colour queue for old family photos. Built from the first tree's night runs (22 to 26 Nov 2026),
# with his family's names, paths and colour hints taken out.
#
# For each photo: FLUX.1 Kontext (mflux) adds colour to a grey copy, then light_keep_colour.py lays that colour over
# the faithful version's own light and shade, so faces, eyes and texture can't change.
#
# Guards (Kontext hung the original Mac on 20 Nov with about 24 Claude chats open):
#  - nights only, 22:30 to 07:30 UK time, and 10 minutes with nobody at the Mac before each photo
#  - a photo starts only with COLOURFREE % memory free; under MEMFLOOR % mid-photo it's killed and colouring stops
#    for the night (close idle chats and try again another night)
#  - someone using the Mac pauses the job; about 2 minutes of use stops that photo (it's tried again later)
# Nothing goes on the page from here: the morning check looks at every face first (references/photos.md).
#
# Queue file, one photo per line (lines starting with # are skipped):
#   name|/full/path/to/faithful.png|hints
#     faithful.png = the restored, faithful version (its light and detail are kept)
#     hints        = era and known colours, as a sentence, e.g. "taken about 1917. The uniform is khaki service dress."
# Start:  caffeinate -i zsh night_colour_queue.sh queue.txt /full/path/to/out
# Test:   DRYRUN=1 zsh night_colour_queue.sh queue.txt /full/path/to/out   (prints what it would run; no guards, no model)
# Knobs:  MEMFLOOR (default 12), COLOURFREE (default 45), MAXTRIES (default 3), and the tool paths below.
set -u
QUEUE=${1:?queue file}; OUT=${2:?output folder}; FIN=$OUT/final; LOG=$OUT/night.log
mkdir -p $OUT/in $FIN
MEMFLOOR=${MEMFLOOR:-12}; COLOURFREE=${COLOURFREE:-45}; MAXTRIES=${MAXTRIES:-3}
HERE=${0:A:h}
MFLUX=${MFLUX:-$HOME/tools/mflux/venv/bin/mflux-generate-kontext}
MODEL=${MODEL:-$HOME/tools/mflux/models/kontext-4bit}
PY=${PY:-$HOME/tools/photo-restore/venv/bin/python}
PAT='mflux-generate-kontext'
KEEP="Keep every person's face, expression, hair, clothing and pose exactly the same, and keep the background, the objects in it and the framing the same."

idle(){ ioreg -c IOHIDSystem | awk '/HIDIdleTime/ {print int($NF/1000000000); exit}'; }
memfree(){ memory_pressure 2>/dev/null | awk -F': ' '/free percentage/ {gsub("%","",$2); print int($2)}'; }
night(){ local hm=$(TZ=Europe/London date +%H%M); (( 10#$hm >= 2230 || 10#$hm < 730 )); }
log(){ echo "$(TZ=Europe/London date +%H:%M) $*" >> $LOG; echo "$*"; }

# prep <faithful> <grey out>: a grey copy at about 1 megapixel, sides in multiples of 16 (blue-tinted scans fooled
# the colour model, so it always gets plain grey). Prints "W H".
prep(){ $PY -I -c '
import cv2, sys
im = cv2.imread(sys.argv[1]); h, w = im.shape[:2]
s = (1024 * 1024 / (w * h)) ** 0.5
W, H = max(512, int(w * s) // 16 * 16), max(512, int(h * s) // 16 * 16)
g = cv2.cvtColor(cv2.resize(im, (W, H), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY)
cv2.imwrite(sys.argv[2], cv2.cvtColor(g, cv2.COLOR_GRAY2BGR)); print(W, H)' "$1" "$2"; }

# colour <name> <grey.png> <W> <H> <hints>: 0 made, 1 failed, 2 memory stop, 3 night over, 4 dry run
colour(){
  local n=$1 in=$2 W=$3 H=$4 hints=$5 done=$OUT/$1.png tries=0
  local lead="Colourise this black-and-white photograph."
  [ -n "$hints" ] && lead="Colourise this black-and-white photograph, ${hints%.}."
  local prompt="$lead Use natural, realistic colours like a colour photograph of that time, with true skin tones. ${KEEP}"
  while [ ! -f $done ] && [ $tries -lt $MAXTRIES ]; do
    if [ -z "${DRYRUN:-}" ]; then
      while ! { night && [ "$(idle)" -ge 600 ] && [ "$(memfree)" -ge $COLOURFREE ]; }; do
        if [ -n "${STARTED:-}" ] && ! night; then return 3; fi
        sleep 60
      done
    fi
    STARTED=1; tries=$((tries + 1))
    local cmd=($MFLUX --model $MODEL --base-model dev-kontext --image-path $in --prompt "$prompt" --width $W --height $H
               --steps 28 --guidance 2.5 --seed 7 --low-ram --mlx-cache-limit-gb 2 --output $done)
    if [ -n "${DRYRUN:-}" ]; then log "DRYRUN $n: ${(j: :)${(q)cmd}}"; return 4; fi
    log "start $n (try $tries), memory free $(memfree)%"
    $cmd < /dev/null >> $LOG 2>&1 &
    local job=$! busy=0 paused=0 killed=""
    while kill -0 $job 2>/dev/null; do
      sleep 2
      local f=$(memfree) i=$(idle)
      if [ -n "$f" ] && [ "$f" -lt $MEMFLOOR ]; then
        log "memory free $f% under $MEMFLOOR%, stopping $n"; pkill -KILL -f "$PAT"; pkill -CONT -f "$PAT"
        killed=1; break
      fi
      if [ "$i" -lt 30 ]; then
        busy=$((busy + 5))
        [ $paused = 0 ] && { pkill -STOP -f "$PAT"; paused=1; log "Mac in use, $n paused"; }
        if [ $busy -ge 120 ]; then log "Mac in use, stopping $n"; pkill -CONT -f "$PAT"; pkill -TERM -f "$PAT"; sleep 5; pkill -KILL -f "$PAT"; break; fi
      else
        busy=0; [ $paused = 1 ] && [ "$i" -ge 300 ] && { pkill -CONT -f "$PAT"; paused=0; log "Mac quiet 5 min, $n resumed"; }
      fi
    done
    wait $job 2>/dev/null
    [ -n "$killed" ] && return 2
  done
  [ -f $done ] && return 0 || return 1
}

lines=("${(@f)$(grep -v '^[[:space:]]*#' $QUEUE | grep -v '^[[:space:]]*$')}")
log "armed: ${#lines} photos; start floor ${COLOURFREE}% free, kill floor ${MEMFLOOR}%"
for line in $lines; do
  name=${line%%|*}; rest=${line#*|}; faithful=${rest%%|*}; hints=${rest#*|}
  if [ -f $FIN/$name.png ]; then log "already done $name"; continue; fi
  if [ ! -f "$faithful" ]; then log "FAIL $name: no file $faithful"; continue; fi
  dims=($(prep "$faithful" $OUT/in/$name.png)) || { log "FAIL prep $name"; continue; }
  colour $name $OUT/in/$name.png $dims[1] $dims[2] "$hints"; r=$?
  case $r in
    0) $PY -I $HERE/light_keep_colour.py "$faithful" $OUT/$name.png $FIN/$name.png >> $LOG 2>&1 \
         && log "OK $name (colour laid on its own light)" || log "FAIL light step $name";;
    2) log "memory too tight for the colour model; colouring stops for tonight (close idle chats)"; break;;
    3) log "07:30, night over"; break;;
    4) ;;
    *) log "FAIL colour $name";;
  esac
done
nc=0; for line in $lines; do [ -f $FIN/${line%%|*}.png ] && nc=$((nc + 1)); done
log "finished: $nc of ${#lines} in colour (morning check before anything goes on the page)"
