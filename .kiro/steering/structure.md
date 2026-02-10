# Project Structure

## Organization Philosophy

エントリポイントとメイン画面が明確な小〜中規模 SPA。機能ごとのディレクトリ分割はまだ少なく、`App.jsx` がロードマップ・課題ライブラリの両方を受け持つ。必要に応じて feature-first や components / pages への分割を検討。

## Directory Patterns

### エントリ・ルート
**Location**: `src/main.jsx`, `src/App.jsx`  
**Purpose**: アプリのマウントとルートコンポーネント。ルーティングは未使用でタブ切り替え（state）で画面を分岐。  
**Example**: `main.jsx` で `createRoot` → `App.jsx` をレンダー。

### スタイル・アセット
**Location**: `src/index.css`, `src/App.css`, `src/assets/`  
**Purpose**: グローバル CSS（Tailwind 取り込み）、コンポーネント用 CSS、画像等。  
**Example**: `index.css` で Tailwind の `@tailwind` を記述。

### レガシー・退避
**Location**: `src/_old/`  
**Purpose**: 旧実装の退避用。本番で参照しない。新規コードはここに置かない。

## Naming Conventions

- **コンポーネント**: PascalCase（例: `App.jsx`）
- **エントリ・設定**: 小文字または kebab（例: `main.jsx`, `vite.config.js`, `tailwind.config.cjs`）
- **CSS**: ケバブまたは BEM 的（Tailwind が中心のためファイル数は少なめ）

## Import Organization

- 相対インポートが基本（例: `./App.jsx`, `./index.css`）。
- パスエイリアス（`@/` 等）は Vite に未設定。ディレクトリが深くなったら `resolve.alias` を検討。

## Code Organization Principles

- 画面単位の状態（タブ、完了ステップ、選択中の課題）はルートの `useState` で保持。規模が増えたら Context や state 管理ライブラリを検討。
- データ（ロードマップステップ・課題ライブラリ）は現状 `App.jsx` 内の定数。共通化・API 化する場合は `src/data/` や API レイヤーを検討。
- 新規画面・機能を足すときは、既存の「タブ＋カード/モーダル」のパターンに揃えると steering の更新を抑えられる。

---
_Document patterns, not file trees. New files following patterns shouldn't require updates_
