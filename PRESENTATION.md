# Presentation Script (5 minutes)

1. Greet and introduce Semantic Versioning: MAJOR.MINOR.PATCH.
2. Show repository branches: main (production), develop, feature/*, hotfix/*, release/*.
3. Open index.html — this is v1.0.0 (show logos and layout).
4. Create feature: keyboard support (feature/keyboard) — apply patches/feature-keyboard/script.js — commit — merge into develop — bump VERSION.md to 1.1.0 — create release/1.1.0 — merge to main — tag v1.1.0.
5. Create hotfix: hotfix/decimal — apply patches/hotfix-decimal/script.js — commit — merge to main — tag v1.1.1 — merge back to develop.
6. Summarize: branches isolate work, semantic versions communicate change type, tags mark releases.
