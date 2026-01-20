#!/bin/bash

while IFS=: read -r key value; do
	case $key in
		MemTotal) mem_total=$value ;;
		MemAvailable) mem_available=$value ;;
	esac
done < /proc/meminfo

mem_total=$(echo $mem_total | awk '{print int($1/1024)}')
mem_available=$(echo $mem_available | awk '{print int($1/1024)}')
mem_used=$((mem_total - mem_available))
mem_percent=$((100 * mem_used / mem_total))

echo "$mem_used $mem_total $mem_percent"
