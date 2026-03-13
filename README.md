# Page Agent デモアプリ

自然言語でWebアプリを操作できるAIエージェントライブラリ [page-agent](https://www.npmjs.com/package/page-agent) のデモアプリケーションです。

サンプルとして用意された旅行予約アプリに対して、「沖縄のリゾートを探して予約して」のような自然言語の指示を出すだけで、検索・フィルタ・フォーム入力をAIが自動実行します。

## 必要な環境

- Node.js 18 以上
- OpenAI互換のAPIキー（OpenAI、Azure OpenAI など）

## セットアップ

```bash
# 依存パッケージのインストール
npm install

# 環境変数の設定
cp .env.example .env.local
```

`.env.local` を開いて、APIキーを設定してください。

```env
NEXT_PUBLIC_LLM_API_KEY=sk-your-api-key-here
NEXT_PUBLIC_LLM_BASE_URL=https://api.openai.com/v1
NEXT_PUBLIC_LLM_MODEL=gpt-4o-mini
```

| 変数名 | 説明 | デフォルト値 |
|---|---|---|
| `NEXT_PUBLIC_LLM_API_KEY` | LLMのAPIキー（必須） | — |
| `NEXT_PUBLIC_LLM_BASE_URL` | APIのベースURL | `https://api.openai.com/v1` |
| `NEXT_PUBLIC_LLM_MODEL` | 使用するモデル名 | `gpt-4o-mini` |

## 起動

```bash
npm run dev
```

ブラウザで http://localhost:3000 を開くとデモ画面が表示されます。

## 使い方

1. 画面上部の「Page Agent Control」パネルからAIエージェントを操作します
2. 「コマンド例」タブにプリセットコマンドが用意されているので、クリックするだけで試せます
3. テキスト入力欄に自由な指示を入力して「実行」ボタンを押すこともできます

### プリセットコマンドの例

| コマンド | 動作 |
|---|---|
| エリアを「京都・祇園」にして、最低評価を4.5以上に絞り込んで | フィルター操作 |
| キーワード欄に「温泉」と入力して検索して | 検索フィールドへの入力 |
| 上限価格を1万円以下に設定して | スライダーの操作 |
| シーサイドリゾート沖縄をクリックして詳細を表示して | カード選択 → 詳細画面への遷移 |
| 予約手続きへ進んで、朝食付きプランを選択して、宿泊者名に山田太郎、メールにtaro@example.comと入力して | 複数ステップのフォーム入力 |

## APIキーに関する注意事項

このデモアプリでは、`page-agent` がブラウザ上でDOMを直接操作する仕組みのため、APIキーをフロントエンド（`NEXT_PUBLIC_` 環境変数）で使用しています。`NEXT_PUBLIC_` プレフィックスの環境変数はビルド時にクライアント側のJavaScriptバンドルに埋め込まれるため、**デプロイして公開した場合、ブラウザの開発者ツールからAPIキーが閲覧可能になります**。

- **ローカル実行（`localhost`）の場合**: 自分のマシンでのみアクセスするため、問題ありません
- **公開サーバーにデプロイする場合**: 訪問者にAPIキーが漏洩し、不正利用されるリスクがあります。公開する場合は、利用上限の設定や、サーバー側でAPIキーを扱うプロキシ構成の検討を推奨します

## 技術スタック

- [Next.js](https://nextjs.org/) 16 (App Router)
- [React](https://react.dev/) 19
- [Tailwind CSS](https://tailwindcss.com/) 4
- [page-agent](https://www.npmjs.com/package/page-agent) — AIエージェントライブラリ

## ライセンス

MIT
