export default function Home() {
  return (
    <main style={{ fontFamily: "sans-serif", padding: "2rem" }}>
      <h1>AI社員 — SNS配信部</h1>
      <p>
        このサービスはAPIのみを提供します。エンドポイント一覧は{" "}
        <code>/api/health</code> を参照してください。
      </p>
    </main>
  );
}
