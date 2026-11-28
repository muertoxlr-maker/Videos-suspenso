#!/bin/bash
# usage: ./shoot.sh scene outname   -> ../stills/outname.png (1080x1920, Lanczos from 2x)
cd "$(dirname "$0")"
args=(); while [ $# -gt 0 ]; do args+=("$1" "../stills/$2.png"); shift 2; done
node render_scene.mjs "${args[@]}" 2>&1 | grep -v "^wrote" 
for ((i=1;i<${#args[@]};i+=2)); do o="${args[$i]}"; python3 -c "
from PIL import Image;import sys;a=Image.open(sys.argv[1].replace('.png','@2x.png'));a.resize((1080,1920),Image.LANCZOS).save(sys.argv[1])" "$o"; done
