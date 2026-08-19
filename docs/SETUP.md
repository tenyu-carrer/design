# セットアップ手順(人間の作業が必要な部分)

このリポジトリの `/api/publish/*` は Instagram・Threads・YouTube への投稿を代行する
Vercel Functions です。プラットフォームの規約上、アカウント認証(OAuth)はアカウント
所有者本人にしか完了できないため、以下はあなたご自身で一度だけ行ってください。
完了後の運用(記事執筆・投稿・レポート)はAI社員(Claude Codeの定期実行)が自動で行います。

## 1. Vercelへのデプロイ

1. https://vercel.com にログイン(GitHubアカウントで可)
2. 「Add New → Project」からこのGitHubリポジトリ (`tenyu-carrer/design`) をImport
3. Framework Preset は自動検出(Next.js)のままでOK。Deployを実行
4. デプロイ完了後に発行されるURL(例: `https://design-xxxx.vercel.app`)を控えておく
5. Project Settings → Environment Variables に、下記2〜4節で取得する値と
   `AI_EMPLOYEE_API_SECRET`(`openssl rand -hex 32` などで生成した任意のランダム文字列)を登録し、
   Redeploy する

## 2. Instagram (Meta Graph API)

Instagramの投稿にはプロフェッショナルアカウント(ビジネス/クリエイター)と、それに
紐づくFacebookページが必要です。

1. https://developers.facebook.com でMetaアプリを新規作成(タイプ: ビジネス)
2. アプリに「Instagram Graph API」製品を追加
3. Instagramアカウントをプロフェッショナルアカウントに変換し、Facebookページと連携
4. Graph API Explorer または System User 経由で `instagram_basic` /
   `instagram_content_publish` / `pages_show_list` 権限を持つトークンを発行し、
   60日間有効な長期トークンに交換
5. `GET /me/accounts` → 該当ページの `access_token` を取得し、
   `GET /{page-id}?fields=instagram_business_account` でInstagramユーザーIDを取得
6. `IG_USER_ID` と `IG_ACCESS_TOKEN` としてVercelに登録
   (トークンは60日で失効するため、定期更新が必要です。運用開始後はAI社員に
   「トークン更新リマインド」を月次レポートに含めるよう依頼できます)

## 3. Threads API

1. 同じMetaアプリに「Threads API」製品を追加
2. `threads_basic` / `threads_content_publish` 権限でOAuth認可を行い、
   長期アクセストークンを取得
3. `GET /me?fields=id` でThreadsユーザーIDを取得
4. `THREADS_USER_ID` と `THREADS_ACCESS_TOKEN` としてVercelに登録

## 4. YouTube Data API v3

1. https://console.cloud.google.com で新規プロジェクトを作成
2. 「APIとサービス」→「有効化」から YouTube Data API v3 を有効化
3. 「認証情報」→ OAuthクライアントID(種類: デスクトップアプリ)を作成し、
   `YT_CLIENT_ID` / `YT_CLIENT_SECRET` を取得
4. OAuth同意画面で `https://www.googleapis.com/auth/youtube.upload` スコープを許可
5. 動画をアップロードするYouTubeチャンネルのGoogleアカウントで一度だけ認可フローを実行し、
   `refresh_token` を取得(例: `google-auth-library` や `oauth2l` などのCLIツールを使用)
6. `YT_REFRESH_TOKEN` としてVercelに登録

## 5. 動作確認

デプロイ後、以下でヘルスチェック:

```
curl https://<your-vercel-domain>/api/health
```

投稿テスト例(Instagram):

```
curl -X POST https://<your-vercel-domain>/api/publish/instagram \
  -H "Authorization: Bearer $AI_EMPLOYEE_API_SECRET" \
  -H "Content-Type: application/json" \
  -d '{"mediaUrl":"https://example.com/test.jpg","caption":"テスト投稿"}'
```

## 6. AI社員への接続

Vercelのデプロイが完了し、上記エンドポイントが動作したら、そのURLと
`AI_EMPLOYEE_API_SECRET` をClaudeに伝えてください。定期実行(Routine)の設定に
組み込み、以後は自動でコンテンツ生成 → WordPress/SNS投稿 → 売上・活動レポートまで
無人で回るようになります。
