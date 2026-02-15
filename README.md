# WindowPilot

WindowPilot is a profile-driven window automation toolkit. It reads layout profiles from JSON and renders platform-specific command plans for macOS (`yabai`) and Windows (PowerShell placeholders).

## Why this design

MVP runs in dry-run mode: it generates deterministic commands you can inspect and execute in your own automation pipeline.

## Quick start

```bash
npm install
npm run build
cp windowpilot.profiles.example.json windowpilot.profiles.json
node dist/cli.js list
node dist/cli.js render workbench --platform mac
```

## CLI

- `windowpilot list [--file <path>]`
- `windowpilot render <profile> [--platform mac|windows] [--file <path>]`

## Scripts

- `npm run dev`
- `npm run typecheck`
- `npm test`
- `npm run build`

## License

MIT
