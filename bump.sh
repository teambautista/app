#!/bin/sh
# Marca una versión nueva de la app (index.html y version.json) antes de publicar.
V=$(date -u +%Y%m%d%H%M%S)
sed -i "s/var BUILD='[0-9]*';/var BUILD='$V';/" index.html
printf '{"v":"%s"}\n' "$V" > version.json
echo "$V"
