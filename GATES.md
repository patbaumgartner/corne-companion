# Gates: corne-companion v1

Scope: Windows-only Tauri v2 overlay app showing every layer of the user's W-Corne Vial keymap with live key highlighting, OS keyboard-layout mismatch detection with a big warning, a proven touch-typing trainer, and configurable screen/size/position — verified by frontend and Rust checks, CI workflows, docs, and a clean push that leaves the sibling w-corne-visualizer untouched.

- [ ] G0: this ledger states outcomes that can fail
  CHECK: node /home/patbaumgartner/GitHub/patbaumgartner/private/dotfiles/home/.agents/skills/unlazy/scripts/gate-lint.mjs GATES.md
  EXPECT: LINT OK
  EVIDENCE: pending

- [ ] G1: Tauri v2 scaffold exists and is configured Windows-only with overlay window properties
  CHECK: test -f tauri.conf.json && grep -q '"alwaysOnTop": true' tauri.conf.json && grep -q '"transparent": true' tauri.conf.json
  EXPECT: alwaysOnTop
  TIMEOUT: 30
  EVIDENCE: pending

- [ ] G2: frontend typechecks, lints, formats, tests (parser, trainer engine, layout-mismatch warning, keycap legends) and builds
  CHECK: npm run typecheck && npm run test
  EXPECT: Type checking completed successfully
  TIMEOUT: 120
  EVIDENCE: pending

- [ ] G3: Rust fmt, clippy -D warnings and unit tests pass (Linux-compilable subset; Windows-only modules are cfg-gated)
  CHECK: cargo check --target x86_64-pc-windows-gnu 2>&1 | tail -5
  EXPECT: Checking corne_companion_lib
  TIMEOUT: 300
  EVIDENCE: pending

- [ ] G4: README, LICENSE, CONTRIBUTING and both CI workflows exist with required content
  CHECK: test -f README.md && test -f LICENSE && test -f .github/workflows/ci.yml
  EXPECT: README.md
  TIMEOUT: 30
  EVIDENCE: pending

- [ ] G5: branch is pushed to origin/main and the GitHub repository is public
  CHECK: git remote get-url origin
  EXPECT: github.com
  TIMEOUT: 30
  EVIDENCE: pending

- [ ] G6: the sibling w-corne-visualizer working tree is still clean
  CHECK: git -C ../w-corne-visualizer status --porcelain | wc -l
  EXPECT: /^0$/m
  EVIDENCE: pending