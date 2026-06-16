"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { App, Button, Form, Input, Segmented } from "antd"
import { LockOutlined, UserOutlined } from "@ant-design/icons"
import { useAuth } from "@/components/AuthProvider"
import { Role } from "@/lib/types"

interface RegisterValues {
  login: string
  code: string
  role: Role
}

export default function RegisterPage() {
  const { message } = App.useApp()
  const { setUser } = useAuth()
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const submit = async (values: RegisterValues) => {
    setLoading(true)
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    })
    const data = await res.json()
    setLoading(false)
    if (!res.ok) {
      message.error(data.error ?? "Ro'yxatdan o'tishda xatolik")
      return
    }
    setUser(data.user)
    message.success("Ro'yxatdan o'tdingiz!")
    router.push(data.user.role === "admin" ? "/admin" : "/")
    router.refresh()
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-5 py-12">
      <div className="mb-6 text-center">
        <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-pine">yangi hisob</div>
        <h1 className="mt-1 font-display text-4xl font-semibold">Ro&apos;yxatdan o&apos;tish</h1>
      </div>
      <div className="rounded-3xl border border-line bg-[#fffdf8] p-6 sm:p-8">
        <Form layout="vertical" onFinish={submit} requiredMark={false} initialValues={{ role: "user" }}>
          <Form.Item name="role" label="Hisob turi">
            <Segmented
              block
              options={[
                { label: "Foydalanuvchi", value: "user" },
                { label: "Admin", value: "admin" },
              ]}
            />
          </Form.Item>
          <Form.Item
            name="login"
            label="Login"
            rules={[{ required: true, message: "Loginni yozing" }, { min: 3, message: "Kamida 3 ta belgi" }]}
          >
            <Input size="large" prefix={<UserOutlined />} placeholder="loginingiz" autoComplete="username" />
          </Form.Item>
          <Form.Item
            name="code"
            label="Kod"
            rules={[{ required: true, message: "Kodni yozing" }, { min: 4, message: "Kamida 4 ta belgi" }]}
          >
            <Input.Password size="large" prefix={<LockOutlined />} placeholder="kamida 4 ta belgi" autoComplete="new-password" />
          </Form.Item>
          <Button type="primary" htmlType="submit" block size="large" loading={loading}>
            Ro&apos;yxatdan o&apos;tish
          </Button>
        </Form>
        <p className="mt-5 text-center text-sm text-ink-soft">
          Hisobingiz bormi?{" "}
          <Link href="/login" className="font-semibold text-saffron hover:underline">
            Kirish
          </Link>
        </p>
      </div>
    </div>
  )
}
