"use client"

import { Suspense, useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { App, Button, Form, Input } from "antd"
import { LockOutlined, UserOutlined } from "@ant-design/icons"
import { useAuth } from "@/components/AuthProvider"

interface LoginValues {
  login: string
  code: string
}

function LoginForm() {
  const { message } = App.useApp()
  const { setUser } = useAuth()
  const router = useRouter()
  const params = useSearchParams()
  const [loading, setLoading] = useState(false)

  const submit = async (values: LoginValues) => {
    setLoading(true)
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    })
    const data = await res.json()
    setLoading(false)
    if (!res.ok) {
      message.error(data.error ?? "Kirishda xatolik")
      return
    }
    setUser(data.user)
    message.success("Xush kelibsiz!")
    const next = params.get("next")
    router.push(next || (data.user.role === "admin" ? "/admin" : "/"))
    router.refresh()
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-5 py-12">
      <div className="mb-6 text-center">
        <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-pine">hisobga kirish</div>
        <h1 className="mt-1 font-display text-4xl font-semibold">Kirish</h1>
      </div>
      <div className="rounded-3xl border border-line bg-[#fffdf8] p-6 sm:p-8">
        <Form layout="vertical" onFinish={submit} requiredMark={false}>
          <Form.Item name="login" label="Login" rules={[{ required: true, message: "Loginni yozing" }]}>
            <Input size="large" prefix={<UserOutlined />} placeholder="admin yoki user" autoComplete="username" />
          </Form.Item>
          <Form.Item name="code" label="Kod" rules={[{ required: true, message: "Kodni yozing" }]}>
            <Input.Password size="large" prefix={<LockOutlined />} placeholder="••••" autoComplete="current-password" />
          </Form.Item>
          <Button type="primary" htmlType="submit" block size="large" loading={loading}>
            Kirish
          </Button>
        </Form>
        <p className="mt-5 text-center text-sm text-ink-soft">
          Hisobingiz yo&apos;qmi?{" "}
          <Link href="/register" className="font-semibold text-saffron hover:underline">
            Ro&apos;yxatdan o&apos;tish
          </Link>
        </p>
      </div>
      <div className="mt-5 rounded-2xl border border-dashed border-line px-5 py-4 text-center text-xs text-ink-soft">
        Demo: <span className="font-semibold text-ink">admin / 1234</span> yoki{" "}
        <span className="font-semibold text-ink">user / 1234</span>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  )
}
