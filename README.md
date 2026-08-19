# AI社員システム — career-design

「AIスキルアップ講座」を中心に、集客〜販売〜報告までを自動で回すAI社員システムです。
Claude Codeが責任者(オーケストレーター)として、以下の各部署を定期実行で運用します。

## 組織図

| 部署 | 役割 | 実行手段 |
| --- | --- | --- |
| コンテンツ制作部 | 記事・SNS原稿・note原稿の執筆 | Claude Codeが直接生成 |
| ブログ運用部 | WordPress記事の下書き〜公開 | WordPress.com MCP (`careerdesignaiblog.wordpress.com`) |
| SNS配信部 | Instagram / Threads / YouTubeへの投稿 | 本リポジトリ (`/api/publish/*`) — Vercelにデプロイ |
| 集客・販売部 | ファネル運用・LINE配信・成約管理 | UTAGE MCP |
| 経理・報告部 | 売上・アクセス状況の定期レポート | Slack / Gmail / Notion MCP |

コンテンツ制作部・ブログ運用部・集客販売部・経理報告部は、Claude Codeが既存のMCP連携
(WordPress.com / UTAGE / Slack / Gmail / Notion)を直接操作するため追加インフラ不要です。
SNS配信部だけは公式に対応するMCP連携が存在しないため、このリポジトリでInstagram Graph API /
Threads API / YouTube Data API v3を直接叩くVercel Functionsを実装しています。

## このリポジトリの中身

```
app/api/publish/instagram/route.ts  # Instagram投稿エンドポイント
app/api/publish/threads/route.ts    # Threads投稿エンドポイント
app/api/publish/youtube/route.ts    # YouTube動画アップロードエンドポイント
app/api/health/route.ts             # ヘルスチェック
lib/instagram.ts, threads.ts, youtube.ts  # 各プラットフォームAPIクライアント
lib/auth.ts                         # 呼び出し元を共有シークレットで認証
docs/SETUP.md                       # デプロイ・API資格情報取得の手順(要人手)
```

## 稼働状況

- [x] WordPress.com新規サイト作成済み: https://careerdesignaiblog.wordpress.com
- [x] UTAGEファネル(AIスキルアップ講座 販売LP)連携確認済み
- [x] Slack / Gmail / Notion 連携確認済み(レポート送信先)
- [ ] Vercelへのデプロイ(要ユーザー作業。`docs/SETUP.md` 参照)
- [ ] Instagram / Threads / YouTube のAPI資格情報登録(要ユーザー作業。プラットフォーム規約上、
      アカウント所有者本人のOAuth認可が必須のため代行不可)

Vercelデプロイ・API資格情報登録が完了すると、AI社員システムが以下を無人で実行します。

1. AIスキルアップ講座に関する記事・SNS原稿を生成
2. WordPressに記事を投稿
3. Instagram / Threads / YouTubeにコンテンツを配信(資格情報登録後)
4. UTAGEのファネル成果(PV・登録数・売上)を集計
5. 売上・活動状況をSlack / Gmail / Notionに定期レポート

## セットアップ

人手が必要な手順は [`docs/SETUP.md`](./docs/SETUP.md) を参照してください。
