#!/bin/bash
# assemble page for this build dir: build.sh EPNUM_FA epfile
L=../lib
sed "s/EPNUM/$1/" $L/index.html | sed 's#<script src="scenes.js"></script>#<script src="scenes.js"></script>#' > index.html
cp $L/core.js $L/cast.js $L/mall.js .
cat $L/cards.js $2 $L/tail.js > scenes.js
python3 $L/timeline.py > /dev/null && echo built
