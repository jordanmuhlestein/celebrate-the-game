#!/bin/sh
# One-shot CI signature updater. NO images, credentials, private Storage access.
# Only this container has ClamAV CDN egress; clamd + probe remain offline.
set -eu
mkdir -p /signatures
if [ ! -f /signatures/main.cvd ] && [ ! -f /signatures/main.cld ]; then
  # Seed the mounted volume from the official preloaded database image to
  # minimize ClamAV's update bandwidth. Do not pull a complete DB unnecessarily.
  for file in /var/lib/clamav/*.cvd /var/lib/clamav/*.cld; do
    if [ -f "$file" ]; then
      cp "$file" /signatures/
    fi
  done
fi
chown -R clamav:clamav /signatures
# Fail closed on update errors; no staleness bypass is permitted.
exec freshclam --datadir=/signatures --stdout
