"use client";

import { useState } from "react";

export default function LoginPage() {
  const [studentCode, setStudentCode] = useState("K001");
  const [password, setPassword] = useState("1234");
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState(false);

  async function onLogin() {
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentCode, password })
      });
      const data = await res.json();
      setResult(JSON.stringify(data, null, 2));
    } catch (e: any) {
      setResult(String(e?.message || e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style= maxWidth: 720, margin: "40px auto", padding: 16 >
      <h1 style= marginTop: 0 >学生登录（云端）</h1>

      <div style= display: "grid", gap: 12 >
        <label>
          学生编号
          <input
            value={studentCode}
            onChange={(e) => setStudentCode(e.target.value)}
            style= width: "100%", padding: 10, fontSize: 16, marginTop: 6 
          />
        </label>

        <label>
          口令
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style= width: "100%", padding: 10, fontSize: 16, marginTop: 6 
          />
        </label>

        <button
          onClick={onLogin}
          disabled={loading}
          style= padding: "10px 14px", fontSize: 16 
        >
          {loading ? "登录中…" : "登录"}
        </button>

        <pre
          style=
            background: "#111",
            color: "#ddd",
            padding: 12,
            borderRadius: 8,
            overflow: "auto"
          
        >
          {result || "(等待登录…)"}
        </pre>
      </div>

      <p style= color: "#666", fontSize: 13 >
        注意：需要在 Vercel 环境变量里配置 SUPABASE_URL 和
        SUPABASE_SERVICE_ROLE_KEY。
      </p>
    </main>
  );
}
