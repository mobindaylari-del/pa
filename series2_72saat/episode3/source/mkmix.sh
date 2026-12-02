#!/bin/bash
L=../lib; { echo "RADIO_SCENES=$1"; echo "DOOR_SCENES=$2"; cat $L/mix_head.py $L/sfx2.py mix_ep.py $L/mix_tail.py; } > mix.py && python3 mix.py
