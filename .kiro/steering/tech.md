# Technology Stack

## Architecture

SPA（Single Page Application）。Vite による開発サーバー・ビルド、React で UI を構成。Docker での実行を想定した設定（ホストバインド・ポーリング）あり。

## Core Technologies

- **Language**: JavaScript (ES modules)
- **Framework**: React 19
- **Build**: Vite 7
- **Styling**: Tailwind CSS 4 (PostCSS)

## Key Libraries

- **UI / Icons**: lucide-react（アイコン）
- **Lint**: ESLint 9（flat config）, react-hooks, react-refresh

## Development Standards

### Code Quality
- ESLint: `js.configs.recommended`, React Hooks, React Refresh (Vite)
- `no-unused-vars`: 大文字・アンダースコア始まり（例: コンポーネント名）は除外

### Testing
- 現時点でテストフレームワークは未導入。必要に応じて Jest / Vitest 等を検討。

## Development Environment

### Required Tools
- Node.js（package.json の engines 未指定のため、LTS 推奨）
- コンテナ利用時は Docker / Docker Compose

### Common Commands
```bash
# Dev
npm run dev

# Build
npm run build

# Lint
npm run lint

# Preview (production buildの確認)
npm run preview
```

## Key Technical Decisions

- **Vite**: 高速 HMR とモダンな ESM ビルド。Docker では `host: true` と `usePolling: true` でホットリロードを確保。
- **Tailwind**: ユーティリティファーストで一貫したデザイン（emerald/lime を基調とした農業系テーマ）。
- **JSX**: TypeScript は未採用。型安全が必要になった段階で段階的導入を検討。

---
_Document standards and patterns, not every dependency_
