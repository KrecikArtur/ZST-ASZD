#!/usr/bin/python3
import re
import subprocess
import sys
from datetime import datetime


def main():
    if len(sys.argv) != 2 or not re.fullmatch(
        r"\d{4}-\d{2}-\d{2}_\d{2}-\d{2}-\d{2}", sys.argv[1]
    ):
        raise SystemExit("Invalid device time format.")

    try:
        requested_time = datetime.strptime(sys.argv[1], "%Y-%m-%d_%H-%M-%S")
    except ValueError as error:
        raise SystemExit("Invalid device date or time.") from error

    time_string = requested_time.strftime("%Y-%m-%d %H:%M:%S")
    timedatectl = "/usr/bin/timedatectl"
    systemctl = "/usr/bin/systemctl"

    # Keep NTP enabled on disk; pause only while timedatectl sets the clock.
    subprocess.run([systemctl, "stop", "systemd-timesyncd.service"], check=True)
    try:
        subprocess.run([timedatectl, "set-time", time_string], check=True)
    finally:
        subprocess.run([systemctl, "start", "systemd-timesyncd.service"], check=True)


if __name__ == "__main__":
    main()
