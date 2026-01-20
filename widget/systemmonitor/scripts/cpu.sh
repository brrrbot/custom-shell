#!/bin/bash

get_cpu_usage() {
    # Read first sample
    read cpu user nice system idle iowait irq softirq steal guest < /proc/stat
    total1=$((user + nice + system + idle + iowait + irq + softirq + steal))
    idle1=$((idle + iowait))

    sleep 0.5

    # Read second sample
    read cpu user nice system idle iowait irq softirq steal guest < /proc/stat
    total2=$((user + nice + system + idle + iowait + irq + softirq + steal))
    idle2=$((idle + iowait))

    # Calculate difference
    total=$((total2 - total1))
    idle_diff=$((idle2 - idle1))

    # Calculate percentage (avoid division by zero)
    if [ "$total" -eq 0 ]; then
        echo 0
    else
        usage=$((100 * (total - idle_diff) / total))
        echo $usage
    fi
}

get_cpu_temp() {
    for temp_file in /sys/class/hwmon/hwmon*/temp*_input; do
        if [ -f "$temp_file" ]; then
            temp=$(cat "$temp_file") 
            temp=$((temp / 1000))
            echo $temp
            return
        fi
    done

    echo "N/A"
}

get_cpu_usage
get_cpu_temp