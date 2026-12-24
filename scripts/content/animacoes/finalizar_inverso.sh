#!/bin/zsh
# Junta os quadros de render-inverso/q nos dois MP4, nos quadros-chave e na folha de contato.
AQUI="${0:A:h}"; cd "${SAIDA_ANIMACOES:?defina a pasta de saída}"; R=render-inverso/q
e=(ffmpeg -v error -y -framerate 30 -i $R/q%04d.png -an -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -movflags +faststart)
conv="scale=out_color_matrix=bt709:out_range=tv"
$e -vf "$conv" -c:v libx264 -preset slow -crf 14 -tune animation inverso-do-quadrado.mp4
# keyframe no início de cada pausa, para o app parar/voltar sem engasgo
$e -vf "$conv" -c:v libx264 -preset veryslow -crf 25 -profile:v high -g 300 -force_key_frames "expr:eq(n,53)+eq(n,129)+eq(n,207)+eq(n,291)" inverso-do-quadrado-leve.mp4
mkdir -p inverso-quadros; rm -f inverso-quadros/*.png(N)
i=1; for f in 0034 0060 0102 0140 0166 0216 0246 0312; do cp $R/q$f.png inverso-quadros/$((i++))-q$f.png; done
$AQUI/contato.sh inverso-contato.png 4 inverso-quadros/*.png(N)
for m in inverso-do-quadrado.mp4 inverso-do-quadrado-leve.mp4; do ffprobe -v error -show_entries stream=codec_name,width,height,nb_frames,duration,bit_rate -of csv=p=0 $m; stat -f '%N %z bytes' $m; done
