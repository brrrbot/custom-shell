#!/bin/bash

if command -v nvidia-smi &> /dev/null; then
	usage=$(nvidia-smi --query-gpu=utilization.gpu --format=csv,noheader,nounits)
	temp=$(nvidia-smi --query-gpu=temperature.gpu --format=csv,noheader,nounits)
	mem_used=$(nvidia-smi --query-gpu=memory.used --format=csv,noheader,nounits)
	mem_total=$(nvidia-smi --query-gpu=memory.total --format=csv,noheader,nounits)

	echo "$usage $temp $mem_used $mem_total"
else
	echo "N/A N/A N/A N/A"
fi
