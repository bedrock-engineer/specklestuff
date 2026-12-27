# Speckle's viewer, on three.js r167

A copy of the source of `@speckle/viewer` 2.31.14, changed to run on three.js r167, so that
geospeckle-viewer can draw 3D Tiles with a current 3d-tiles-renderer (0.4 and up need three.js
r166 or newer; the package on npm is minified and tied to r140).

It comes from [specklesystems/speckle-server](https://github.com/specklesystems/speckle-server)
at tag 2.31.14 (commit `51d43b91c4681a75bff8b285da7f443a4599da67`): `packages/viewer/src`, with
`packages/viewer/test` in `test/`. Copyright 2020-present AEC Systems, Apache License 2.0
([LICENSE](LICENSE)).

The commit that added this folder is an unchanged copy (line endings aside), so
`git log -p packages/geospeckle-viewer/src/vendor/speckle-viewer` shows everything we changed since.
Every file we changed says so in its first line, as the license asks: add that line to a file
when you change it.
Keep changes small and in Speckle's own formatting (prettier, not oxfmt; both oxfmt and oxlint
skip this folder), so that a later fix of theirs still applies.
