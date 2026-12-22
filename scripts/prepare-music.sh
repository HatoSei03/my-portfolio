#!/bin/sh
# Prepares the background track for the web: sh scripts/prepare-music.sh audio/sb_bringmethesky.mp3
# "Bring Me The Sky" by Scott Buckley, CC BY 4.0, www.scottbuckley.com.au. Changes (named in the credits): silence at both ends shortened,
# loud and quiet parts brought closer together so it can stay in the background, compressed to Opus (AAC for browsers without Ogg Opus).
set -e
F="atrim=start=0.6:end=230.9,asetpts=PTS-STARTPTS,acompressor=threshold=-28dB:ratio=2.4:attack=150:release=1800:knee=6:detection=rms,afade=t=in:d=0.15,afade=t=out:st=229.3:d=1"
OUT=public/audio/bring-me-the-sky
mkdir -p public/audio
ffmpeg -v error -y -i "$1" -map 0:a -map_metadata -1 -af "$F" -c:a libopus -b:a 64k -vbr on -metadata title="Bring Me The Sky" -metadata artist="Scott Buckley" -metadata comment="CC BY 4.0, www.scottbuckley.com.au" $OUT.ogg &
ffmpeg -v error -y -i "$1" -map 0:a -map_metadata -1 -af "$F" -c:a aac -b:a 96k -movflags +faststart -metadata title="Bring Me The Sky" -metadata artist="Scott Buckley" -metadata comment="CC BY 4.0, www.scottbuckley.com.au" $OUT.m4a &
wait
