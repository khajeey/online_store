"use client"

import { App, ConfigProvider } from "antd"
import AuthProvider from "@/components/AuthProvider"

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#e05a10",
          colorInfo: "#e05a10",
          colorSuccess: "#1e5c44",
          colorTextBase: "#1d1812",
          colorBgContainer: "#fffdf8",
          colorBgElevated: "#fffdf8",
          colorBorder: "#ddd0b8",
          colorBorderSecondary: "#e9deca",
          borderRadius: 10,
          fontFamily: "var(--font-manrope), sans-serif",
        },
        components: {
          Button: { fontWeight: 600, primaryShadow: "none" },
          Table: { headerBg: "#ece1cb", headerSplitColor: "transparent" },
        },
      }}
    >
      <App>
        <AuthProvider>{children}</AuthProvider>
      </App>
    </ConfigProvider>
  )
}
