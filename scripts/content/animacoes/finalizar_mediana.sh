#!/bin/zsh
# Junta os quadros de render-mediana/q nos dois MP4, nos quadros-chave e na folha de contato.
AQUI="${0:A:h}"; cd "${SAIDA_ANIMACOES:?defina a pasta de saída}"; R=render-mediana/q
e=(ffmpeg -v error -y -framerate 30 -i $R/q%04d.png -an -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -movflags +faststart)
conv="scale=out_color_matrix=bt709:out_range=tv"
$e -vf "$conv" -c:v libx264 -preset slow -crf 14 -tune animation mediana-em-fila.mp4
# keyframe no início de cada pausa (quadros 64, 174 e 270)
$e -vf "$conv" -c:v libx264 -preset veryslow -crf 26 -profile:v high -g 300 -force_key_frames "expr:eq(n,63)+eq(n,173)+eq(n,269)" mediana-em-fila-leve.mp4
mkdir -p mediana-quadros; rm -f mediana-quadros/*.png(N)
i=1; for f in 0001 0034 0072 0104 0134 0182 0230 0280; do cp $R/q$f.png mediana-quadros/$((i++))-q$f.png; done
$AQUI/contato.sh mediana-contato.png 4 mediana-quadros/*.png
for m in mediana-em-fila.mp4 mediana-em-fila-leve.mp4; do ffprobe -v error -show_entries stream=codec_name,width,height,nb_frames,duration -of csv=p=0 $m; ffprobe -v error -select_streams v -skip_frame nokey -show_entries frame=pts_time -of csv=p=0 $m | tr '\n' ' '; stat -f '%N %z bytes' $m; done
