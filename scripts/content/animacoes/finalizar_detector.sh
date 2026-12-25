#!/bin/zsh
# Junta os quadros de render-detector/q nos dois MP4, nos quadros-chave e na folha de contato.
AQUI="${0:A:h}"; cd "${SAIDA_ANIMACOES:?defina a pasta de saída}"; R=render-detector/q; N=detector-convertendo
e=(ffmpeg -v error -y -framerate 30 -i $R/q%04d.png -an -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -movflags +faststart)
conv="scale=out_color_matrix=bt709:out_range=tv"
$e -vf "$conv" -c:v libx264 -preset slow -crf 14 -tune animation $N.mp4
# keyframe no início de cada pausa (quadros 70, 148, 208 e 312)
$e -vf "$conv" -c:v libx264 -preset veryslow -crf 26 -profile:v high -g 300 -force_key_frames "expr:eq(n,69)+eq(n,147)+eq(n,207)+eq(n,311)" $N-leve.mp4
mkdir -p $N-quadros; rm -f $N-quadros/*.png(N)
i=1; for f in 0030 0079 0100 0122 0157 0182 0217 0256 0268 0280 0294 0321; do cp $R/q$f.png $N-quadros/$((i++))-q$f.png; done
$AQUI/contato.sh $N-contato.png 4 $N-quadros/*.png
for m in $N.mp4 $N-leve.mp4; do ffprobe -v error -show_entries stream=codec_name,width,height,nb_frames,duration -of csv=p=0 $m; ffprobe -v error -select_streams v -skip_frame nokey -show_entries frame=pts_time -of csv=p=0 $m | tr '\n' ' '; stat -f '%N %z bytes' $m; done
