#!/bin/bash
download_s3() {
  set -eu
  export PATH=/usr/bin:/bin:/usr/sbin:/sbin
  umask 077

  if [[ $(uname -s) != Darwin || $(sysctl -n hw.optional.arm64) != 1 ]]; then
    echo 'S3 Code requires a Mac with Apple Silicon.' >&2
    exit 1
  fi

  name=S3-Code-1.2.2-arm64.dmg
  checksum=29333803610f1e22c07e20509a28de580ddac8a2002e858bf5122cc6c1e93d7e
  url="https://github.com/Synur-Tech/s3code-downloads/releases/download/v1.2.2/$name"
  destination="$HOME/Downloads/$name"
  if [[ -e "$destination" || -L "$destination" ]]; then
    echo "Move the existing $destination before downloading again." >&2
    exit 1
  fi

  temp=$(mktemp -d "$HOME/Downloads/.s3-download.XXXXXXXX")
  trap 'rm -rf "$temp"' EXIT
  trap 'exit 1' HUP INT TERM
  curl -q --proto '=https' --proto-redir '=https' -fSL -o "$temp/$name" "$url"
  (cd "$temp" && printf '%s  %s\n' "$checksum" "$name" | shasum -a 256 -c -)
  ln "$temp/$name" "$HOME/Downloads/"
  printf 'Open %s in Finder and drag S3 Code (Beta) into Applications.\n' "$destination"
}
download_s3
