"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import {
  App,
  Button,
  Form,
  Input,
  InputNumber,
  Modal,
  Popconfirm,
  Select,
  Table,
  Tabs,
  Tag,
} from "antd"
import { DeleteOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons"
import type { ColumnsType } from "antd/es/table"
import { Order, Product } from "@/lib/types"
import { formatPrice } from "@/lib/format"
import { categoryColors } from "@/components/ProductCard"

const categories = ["Texnika", "Kiyim", "Uy-ro'zg'or", "Aksessuar"]

interface ProductFormValues {
  name: string
  description?: string
  price: number
  category: string
  image?: string
  stock: number
}

export default function AdminPage() {
  const { message } = App.useApp()
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Product | null>(null)
  const [saving, setSaving] = useState(false)
  const [form] = Form.useForm<ProductFormValues>()
  const imageValue = Form.useWatch("image", form)

  const load = useCallback(async () => {
    setLoading(true)
    const [productsRes, ordersRes] = await Promise.all([
      fetch("/api/products"),
      fetch("/api/orders"),
    ])
    setProducts(await productsRes.json())
    setOrders(await ordersRes.json())
    setLoading(false)
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const openCreate = () => {
    setEditing(null)
    form.resetFields()
    setModalOpen(true)
  }

  const openEdit = (product: Product) => {
    setEditing(product)
    form.setFieldsValue(product)
    setModalOpen(true)
  }

  const save = async (values: ProductFormValues) => {
    setSaving(true)
    const res = await fetch(editing ? `/api/products/${editing.id}` : "/api/products", {
      method: editing ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    })
    setSaving(false)
    if (!res.ok) {
      message.error("Saqlashda xatolik")
      return
    }
    message.success(editing ? "Mahsulot yangilandi" : "Mahsulot qo'shildi")
    setModalOpen(false)
    load()
  }

  const removeProduct = async (product: Product) => {
    const res = await fetch(`/api/products/${product.id}`, { method: "DELETE" })
    if (!res.ok) {
      message.error("O'chirishda xatolik")
      return
    }
    message.success(`"${product.name}" o'chirildi`)
    load()
  }

  const revenue = useMemo(() => orders.reduce((sum, o) => sum + o.total, 0), [orders])

  const productColumns: ColumnsType<Product> = [
    {
      title: "Rasm",
      dataIndex: "image",
      width: 70,
      render: (image: string, record) => (
        <img
          src={image || `https://picsum.photos/seed/${record.id}/100/100`}
          alt={record.name}
          className="h-11 w-11 rounded-lg object-cover"
        />
      ),
    },
    {
      title: "Nomi",
      dataIndex: "name",
      render: (name: string) => <span className="font-semibold">{name}</span>,
    },
    {
      title: "Bo'lim",
      dataIndex: "category",
      width: 130,
      filters: categories.map((c) => ({ text: c, value: c })),
      onFilter: (value, record) => record.category === value,
      render: (c: string) => <Tag color={categoryColors[c]}>{c}</Tag>,
    },
    {
      title: "Narx",
      dataIndex: "price",
      width: 160,
      sorter: (a, b) => a.price - b.price,
      render: (p: number) => <span className="font-semibold">{formatPrice(p)}</span>,
    },
    {
      title: "Ombor",
      dataIndex: "stock",
      width: 110,
      sorter: (a, b) => a.stock - b.stock,
      render: (s: number) => (s > 0 ? `${s} ta` : <Tag color="red">Tugagan</Tag>),
    },
    {
      title: "",
      key: "actions",
      width: 100,
      align: "right",
      render: (_, record) => (
        <div className="flex justify-end gap-1">
          <Button type="text" icon={<EditOutlined />} onClick={() => openEdit(record)} />
          <Popconfirm
            title="O'chirilsinmi?"
            description={record.name}
            okText="Ha"
            cancelText="Yo'q"
            onConfirm={() => removeProduct(record)}
          >
            <Button type="text" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </div>
      ),
    },
  ]

  const orderColumns: ColumnsType<Order> = [
    {
      title: "№",
      dataIndex: "id",
      width: 110,
      render: (id: string) => <span className="font-mono text-xs">{id.slice(0, 8).toUpperCase()}</span>,
    },
    {
      title: "Mijoz",
      dataIndex: "customer",
      width: 180,
      render: (customer: Order["customer"]) => (
        <div>
          <div className="font-semibold">{customer.name}</div>
          <div className="text-xs text-ink-soft">{customer.phone}</div>
        </div>
      ),
    },
    {
      title: "Buyurtma",
      dataIndex: "items",
      render: (items: Order["items"]) => (
        <span className="text-sm">{items.map((i) => `${i.qty} × ${i.name}`).join(", ")}</span>
      ),
    },
    {
      title: "Jami",
      dataIndex: "total",
      width: 160,
      render: (t: number) => <span className="font-semibold">{formatPrice(t)}</span>,
    },
    {
      title: "Sana",
      dataIndex: "createdAt",
      width: 150,
      render: (d: string) =>
        new Date(d).toLocaleString("ru-RU", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
    },
    {
      title: "Holat",
      dataIndex: "status",
      width: 100,
      render: (s: string) => <Tag color="processing">{s}</Tag>,
    },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-pine">boshqaruv</div>
          <h1 className="mt-1 font-display text-4xl font-semibold">Admin panel</h1>
        </div>
        <Button type="primary" size="large" icon={<PlusOutlined />} onClick={openCreate}>
          Yangi mahsulot
        </Button>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-line bg-[#fffdf8] p-5">
          <div className="text-xs font-semibold uppercase tracking-widest text-ink-soft">
            Mahsulotlar
          </div>
          <div className="mt-1 font-display text-3xl font-bold">{products.length}</div>
        </div>
        <div className="rounded-2xl border border-line bg-[#fffdf8] p-5">
          <div className="text-xs font-semibold uppercase tracking-widest text-ink-soft">
            Buyurtmalar
          </div>
          <div className="mt-1 font-display text-3xl font-bold">{orders.length}</div>
        </div>
        <div className="rounded-2xl border border-line bg-[#fffdf8] p-5">
          <div className="text-xs font-semibold uppercase tracking-widest text-ink-soft">Tushum</div>
          <div className="mt-1 font-display text-3xl font-bold text-pine">{formatPrice(revenue)}</div>
        </div>
      </div>

      <Tabs
        defaultActiveKey="products"
        items={[
          {
            key: "products",
            label: "Mahsulotlar",
            children: (
              <Table
                rowKey="id"
                loading={loading}
                dataSource={products}
                columns={productColumns}
                pagination={{ pageSize: 8 }}
                scroll={{ x: 720 }}
              />
            ),
          },
          {
            key: "orders",
            label: `Buyurtmalar (${orders.length})`,
            children: (
              <Table
                rowKey="id"
                loading={loading}
                dataSource={orders}
                columns={orderColumns}
                pagination={{ pageSize: 8 }}
                scroll={{ x: 820 }}
              />
            ),
          },
        ]}
      />

      <Modal
        title={editing ? "Mahsulotni tahrirlash" : "Yangi mahsulot"}
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        onOk={() => form.submit()}
        okText="Saqlash"
        cancelText="Bekor"
        confirmLoading={saving}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={save}
          requiredMark={false}
          initialValues={{ category: "Texnika", stock: 10 }}
          className="pt-2"
        >
          <Form.Item name="name" label="Nomi" rules={[{ required: true, message: "Nomini yozing" }]}>
            <Input placeholder="Mahsulot nomi" />
          </Form.Item>
          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              name="price"
              label="Narx (so'm)"
              rules={[{ required: true, message: "Narxini yozing" }]}
            >
              <InputNumber<number>
                min={0}
                step={1000}
                style={{ width: "100%" }}
                formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, " ")}
                parser={(value) => Number((value ?? "").replace(/\s/g, ""))}
              />
            </Form.Item>
            <Form.Item
              name="stock"
              label="Ombordagi soni"
              rules={[{ required: true, message: "Sonini yozing" }]}
            >
              <InputNumber min={0} style={{ width: "100%" }} />
            </Form.Item>
          </div>
          <Form.Item name="category" label="Bo'lim" rules={[{ required: true }]}>
            <Select options={categories.map((c) => ({ value: c, label: c }))} />
          </Form.Item>
          <Form.Item name="description" label="Tavsif">
            <Input.TextArea rows={3} placeholder="Qisqacha tavsif" />
          </Form.Item>
          <Form.Item name="image" label="Rasm (URL)">
            <Input placeholder="https://images.unsplash.com/..." />
          </Form.Item>
          {imageValue && (
            <img src={imageValue} alt="Ko'rib chiqish" className="h-24 w-full rounded-xl object-cover" />
          )}
        </Form>
      </Modal>
    </div>
  )
}
