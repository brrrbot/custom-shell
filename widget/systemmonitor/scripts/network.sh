#!/bin/bash

interface=$(ip route | grep default | awk '{print $5}' | head -1)

if [ -z "$interface" ]; then
	echo "0 0"
	exit
fi

read rx_bytes_1 tx_bytes_1 < <(awk -v iface="$interface" '$1 == iface":" {print $2, $10}' /proc/net/dev)
sleep 1
read rx_bytes_2 tx_bytes_2 < <(awk -v iface="$interface" '$1 == iface":" {print $2, $10}' /proc/net/dev)

# Calculate speed
rx_rate=$(( (rx_bytes_2 - rx_bytes_1) / 1024 ))
tx_rate=$(( (tx_bytes_2 - tx_bytes_1) / 1024 ))

echo "$rx_rate $tx_rate"