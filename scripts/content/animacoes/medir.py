"""python3 -I medir.py quadro.png x,y ... -> luminância linear relativa ao primeiro ponto (média 7x7)"""
import subprocess, sys
base = None
for p in sys.argv[2:]:
    x, y = map(int, p.split(','))
    b = subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-vf', f'crop=7:7:{x-3}:{y-3}', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout
    c = [sum(b[i::3]) / 49 for i in range(3)]
    l = [(v / 255 / 12.92 if v < 10.3 else ((v / 255 + .055) / 1.055) ** 2.4) for v in c]
    Y = .2126 * l[0] + .7152 * l[1] + .0722 * l[2]; base = base or Y
    print(p, [round(v) for v in c], 'Y rel', round(Y / base, 3))
