#!/bin/zsh
# Junta os quadros de render-atenuacao/q nos dois MP4, nos quadros-chave e na folha de contato.
AQUI="${0:A:h}"; cd "${SAIDA_ANIMACOES:?defina a pasta de saída}"; R=render-atenuacao/q
e=(ffmpeg -v error -y -framerate 30 -i $R/q%04d.png -an -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -movflags +faststart)
conv="scale=out_color_matrix=bt709:out_range=tv"
$e -vf "$conv" -c:v libx264 -preset slow -crf 14 -tune animation feixe-atenuando.mp4
# keyframe no início de cada pausa, para o app parar/voltar sem engasgo
$e -vf "$conv" -c:v libx264 -preset veryslow -crf 25 -profile:v high -g 300 -force_key_frames "expr:eq(n,48)+eq(n,132)+eq(n,216)+eq(n,302)" feixe-atenuando-leve.mp4
mkdir -p atenuacao-quadros; rm -f atenuacao-quadros/*.png(N)
i=1; for f in 0024 0058 0108 0142 0192 0226 0278 0312; do cp $R/q$f.png atenuacao-quadros/$((i++))-q$f.png; done
$AQUI/contato.sh atenuacao-contato.png 4 atenuacao-quadros/*.png(N)
for m in feixe-atenuando.mp4 feixe-atenuando-leve.mp4; do ffprobe -v error -show_entries stream=codec_name,width,height,nb_frames,duration,bit_rate -of csv=p=0 $m; stat -f '%N %z bytes' $m; done
