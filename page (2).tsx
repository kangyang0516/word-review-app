export const runtime = "nodejs";

import bcrypt from "bcryptjs";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

type LoginBody = {
  studentCode?: string;
  password?: string;
};

export async function POST(req: Request) {
  let body: LoginBody = {};
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const studentCode = String(body.studentCode || "").trim();
  const password = String(body.password || "");

  if (!studentCode || !password) {
    return Response.json({ ok: false, error: "Missing studentCode/password" }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();

  const { data, error } = await supabase
    .from("students")
    .select("student_code,name,password_hash,class_name,status")
    .eq("student_code", studentCode)
    .maybeSingle();

  if (error) {
    return Response.json({ ok: false, error: error.message }, { status: 500 });
  }
  if (!data) {
    return Response.json({ ok: false, error: "Student not found" }, { status: 401 });
  }
  if (data.status !== "active") {
    return Response.json({ ok: false, error: "Student disabled" }, { status: 403 });
  }

  // 注意：我们在 SQL 里用了 pgcrypto 的 crypt() 生成 bcrypt hash。
  // bcryptjs 可以直接验证 bcrypt hash。
  const passOk = await bcrypt.compare(password, data.password_hash);
  if (!passOk) {
    return Response.json({ ok: false, error: "Wrong password" }, { status: 401 });
  }

  return Response.json({
    ok: true,
    student: {
      studentCode: data.student_code,
      name: data.name,
      className: data.class_name
    }
  });
}
