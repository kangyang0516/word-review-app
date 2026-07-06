export default function HomePage() {
  return (
    <main style= maxWidth: 720, margin: "40px auto", padding: 16 >
      <h1 style= marginTop: 0 >小学生单词复习程序（云端版）</h1>
      <p>第一步：先跑通云端登录接口。</p>
      <ul>
        <li>
          <a href="/login">打开登录页</a>
        </li>
        <li>
          <a href="/api/health">健康检查接口</a>
        </li>
      </ul>
    </main>
  );
}
