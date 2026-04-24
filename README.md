# love-diagnosis-page

Notion本文から遷移して使う、スマホ対応の恋愛診断ページ（React + Vite）です。

## 概要
- 10問の診断に回答するとタイプ別の結果を表示
- 結果画面に「Notion本文に戻って3ステップを読む」ボタンを表示
- 戻り先URLは環境変数 `VITE_NOTION_RETURN_URL` で設定可能（未設定時は指定済みNotion URLへ遷移）

## ローカル起動
```bash
npm install
npm run dev
```

## 事前設定（Notion戻り先URL）
1. `.env.example` をコピーして `.env` を作成
2. `VITE_NOTION_RETURN_URL` にNotion本文URLを設定

```bash
cp .env.example .env
```

`.env` 例:
```bash
VITE_NOTION_RETURN_URL=https://www.notion.so/your-page
```

※ `.env` を作らない場合でも、デフォルトで指定済みNotion URLへ戻ります。

## ビルド
```bash
npm run build
npm run preview
```

## Vercelで公開する手順
1. GitHubへpush
2. Vercelで「Add New Project」→ このリポジトリを選択
3. Framework Preset は **Vite** を選択（通常自動判定）
4. Environment Variables に以下を設定
   - `VITE_NOTION_RETURN_URL` = Notion本文URL（未定なら `#`）
5. Deploy

### ルーティング
この構成は単一ページ（`/`）のため、追加の `vercel.json` は不要です。

## Notion連携イメージ
- Notion本文内の「診断する」ボタン → このページURLへ遷移
- 診断完了後の「Notion本文に戻って3ステップを読む」ボタン → `VITE_NOTION_RETURN_URL` へ戻る
