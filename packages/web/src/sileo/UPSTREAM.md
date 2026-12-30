# Sileo source import

Upstream: https://github.com/hiaaryan/sileo
Source tree: b70fd826537dcdf0329e55f1e9ab208a66b61c79
Original package: packages/sileo/src

All eight package source files are included. The only source change is adding
an explicit nullable generic to two mutable refs in toast.tsx for React 18
TypeScript compatibility. The SVG geometry, CSS, original icons, runtime
state machine, public API and transition constants are unchanged.

The Kayan showcase adapter lives separately in showcase/web/src/sileo.
The upstream Next.js marketing site and its commercial demo dependencies are
not included; the native Kayan lab demonstrates the package API.
