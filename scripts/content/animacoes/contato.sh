#!/bin/zsh
# contato.sh <saida.png> <colunas> <png...>
o=$1; c=$2; shift 2; n=$#; a=(); for f in "$@"; do a+=(-i "$f"); done
r=$(( (n + c - 1) / c )); l=""; for ((i=0;i<n;i++)); do l+="$(( i % c == 0 ? 0 : 1 ))" ; done
f=""; for ((i=0;i<n;i++)); do f+="[$i:v]scale=720:540,pad=iw+12:ih+12:6:6:0x05060a[v$i];"; done
lay=""; for ((i=0;i<n;i++)); do lay+="$(( (i % c) * 732 ))_$(( (i / c) * 552 ))|"; done
v=""; for ((i=0;i<n;i++)); do v+="[v$i]"; done
ffmpeg -v error -y "${a[@]}" -filter_complex "$f${v}xstack=inputs=${n}:layout=${lay%|}:fill=0x05060a" -frames:v 1 "$o"
