"use client"

import { useState } from "react"
import { App, Button, Drawer, Empty, Form, Input, InputNumber } from "antd"
import { DeleteOutlined } from "@ant-design/icons"
import { cartTotal, useCart } from "@/store/cart"
import { formatPrice } from "@/lib/format"

interface CheckoutValues {
  name: string
  phone: string
}

export default function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { notification } = App.useApp()
  const { items, remove, setQty, clear } = useCart()
  const [submitting, setSubmitting] = useState(false)
  const [form] = Form.useForm<CheckoutValues>()
  const total = cartTotal(items)

  const checkout = async (values: CheckoutValues) => {
    setSubmitting(true)
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customer: values,
        items: items.map((i) => ({
          productId: i.product.id,
          name: i.product.name,
          price: i.product.price,
          qty: i.qty,
        })),
        total,
      }),
    })
    setSubmitting(false)
    if (!res.ok) {
      notification.error({ message: "Xatolik", description: "Buyurtma yuborilmadi, qayta urinib ko'ring" })
      return
    }
    const order = await res.json()
    notification.success({
      message: "Buyurtma qabul qilindi 🎉",
      description: `№ ${order.id.slice(0, 8).toUpperCase()} — tez orada aloqaga chiqamiz`,
    })
    clear()
    form.resetFields()
    onClose()
  }

  return (
    <Drawer
      title={<span className="font-display text-xl font-semibold">Savat</span>}
      open={open}
      onClose={onClose}
      width="min(430px, 100vw)"
      styles={{ body: { paddingTop: 16 } }}
    >
      {items.length === 0 ? (
        <Empty description="Savat hozircha bo'sh" />
      ) : (
        <div className="flex h-full flex-col">
          <div className="flex-1 space-y-5 overflow-y-auto pr-1">
            {items.map((item) => (
              <div key={item.product.id} className="flex gap-3">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="h-16 w-16 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <div className="font-semibold leading-tight">{item.product.name}</div>
                  <div className="text-sm text-ink-soft">{formatPrice(item.product.price)}</div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <InputNumber
                      size="small"
                      min={1}
                      max={Math.max(item.product.stock, 1)}
                      value={item.qty}
                      onChange={(value) => setQty(item.product.id, value ?? 1)}
                    />
                    <Button
                      size="small"
                      type="text"
                      danger
                      icon={<DeleteOutlined />}
                      onClick={() => remove(item.product.id)}
                    />
                  </div>
                </div>
                <div className="font-display font-semibold">
                  {formatPrice(item.product.price * item.qty)}
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-dashed border-line pt-4">
            <div className="mb-4 flex items-baseline justify-between">
              <span className="text-sm uppercase tracking-widest text-ink-soft">Jami</span>
              <span className="font-display text-2xl font-bold">{formatPrice(total)}</span>
            </div>
            <Form form={form} layout="vertical" onFinish={checkout} requiredMark={false}>
              <Form.Item name="name" label="Ismingiz" rules={[{ required: true, message: "Ismingizni yozing" }]}>
                <Input placeholder="Hojiakbar" size="large" />
              </Form.Item>
              <Form.Item name="phone" label="Telefon" rules={[{ required: true, message: "Raqamingizni yozing" }]}>
                <Input placeholder="+998 90 123 45 67" size="large" />
              </Form.Item>
              <Button type="primary" htmlType="submit" block size="large" loading={submitting}>
                Xarid qilish — {formatPrice(total)}
              </Button>
            </Form>
          </div>
        </div>
      )}
    </Drawer>
  )
}
