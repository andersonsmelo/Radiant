#!/bin/zsh
# Junta os quadros de render-coincidencia/q nos dois MP4, nos quadros-chave e na folha de contato.
AQUI="${0:A:h}"; cd "${SAIDA_ANIMACOES:?defina a pasta de saída}"; R=render-coincidencia/q; N=coincidencia-de-campo
e=(ffmpeg -v error -y -framerate 30 -i $R/q%04d.png -an -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -movflags +faststart)
conv="scale=out_color_matrix=bt709:out_range=tv"
$e -vf "$conv" -c:v libx264 -preset slow -crf 14 -tune animation $N.mp4
# keyframe no início de cada pausa (quadros 58, 132, 212 e 306)
$e -vf "$conv" -c:v libx264 -preset veryslow -crf 26 -profile:v high -g 300 -force_key_frames "expr:eq(n,57)+eq(n,131)+eq(n,211)+eq(n,305)" $N-leve.mp4
mkdir -p $N-quadros; rm -f $N-quadros/*.png(N)
i=1; for f in 0001 0066 0092 0140 0174 0220 0286 0314; do cp $R/q$f.png $N-quadros/$((i++))-q$f.png; done
$AQUI/contato.sh $N-contato.png 4 $N-quadros/*.png
for m in $N.mp4 $N-leve.mp4; do ffprobe -v error -show_entries stream=codec_name,width,height,nb_frames,duration -of csv=p=0 $m; ffprobe -v error -select_streams v -skip_frame nokey -show_entries frame=pts_time -of csv=p=0 $m | tr '\n' ' '; stat -f '%N %z bytes' $m; done
