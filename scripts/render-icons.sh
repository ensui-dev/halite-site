#!/bin/sh
# Makes the favicons from the working suite mark (site.md §2, Images). Run by hand when the mark
# changes, then commit the results. Needs rsvg-convert. Usage:
#   scripts/render-icons.sh <design workspace>/web/proposals/marks/working/svg
set -eu
src=${1:?the marks folder}
out=$(dirname "$0")/../public
# The SVG favicon: the light mark, switching to the dark mark's colours by prefers-color-scheme.
light_bg=$(sed -n 's/.*<rect[^>]*fill="\(#[0-9a-f]*\)".*/\1/p' "$src/halite-icon.svg")
dark_bg=$(sed -n 's/.*<rect[^>]*fill="\(#[0-9a-f]*\)".*/\1/p' "$src/halite-icon-dark.svg")
dark_fg=$(sed -n 's/.*<path fill="\(#[0-9a-f]*\)".*/\1/p' "$src/halite-icon-dark.svg")
[ -n "$light_bg" ] && [ -n "$dark_bg" ] && [ -n "$dark_fg" ]
sed "s|<rect|<style>@media (prefers-color-scheme: dark){rect{fill:$dark_bg}path{fill:$dark_fg}}</style><rect|" \
  "$src/halite-icon.svg" > "$out/favicon.svg"
rsvg-convert -w 32 -h 32 "$src/halite-icon.svg" -o "$out/favicon-32.png"
rsvg-convert -w 180 -h 180 "$src/halite-icon.svg" -o "$out/apple-touch-icon.png"
for f in halite-icon halite-icon-dark vault-icon vault-icon-dark; do cp "$src/$f.svg" "$out/marks/$f.svg"; done
