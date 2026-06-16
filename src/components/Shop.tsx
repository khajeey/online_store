"use client"

import { useMemo, useState } from "react"
import { App, Button, Empty, Input, Modal, Select, Tag } from "antd"
import { SearchOutlined, ShoppingOutlined } from "@ant-design/icons"
import { Product } from "@/lib/types"
import { useCart } from "@/store/cart"
import { formatPrice } from "@/lib/format"
import ProductCard, { categoryColors } from "./ProductCard"

const categories = ["Hammasi", "Texnika", "Kiyim", "Uy-ro'zg'or", "Aksessuar"]

const tickerItems = [
  "Bepul yetkazib berish",
  "14 kun ichida qaytarish",
  "Halol savdo",
  "Har juma yangi kolleksiya",
  "Naqd yoki karta",
]

export default function Shop({ products }: { products: Product[] }) {
  const { message } = App.useApp()
  const add = useCart((s) => s.add)
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("Hammasi")
  const [sort, setSort] = useState("yangi")
  const [selected, setSelected] = useState<Product | null>(null)

  const visible = useMemo(() => {
    let list = products
    if (category !== "Hammasi") list = list.filter((p) => p.category === category)
    if (query.trim()) {
      const q = query.trim().toLowerCase()
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      )
    }
    const sorted = [...list]
    if (sort === "arzon") sorted.sort((a, b) => a.price - b.price)
    if (sort === "qimmat") sorted.sort((a, b) => b.price - a.price)
    if (sort === "yangi") sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    return sorted
  }, [products, category, query, sort])

  const addToCart = (product: Product) => {
    add(product)
    message.success(`"${product.name}" savatga qo'shildi`)
  }

  return (
    <div>
      <section className="relative mx-auto max-w-6xl px-6 pb-14 pt-16">
        <div className="grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="mb-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] text-pine">
              <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-saffron" />
              Toshkent · onlayn bozor
            </div>
            <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ink md:text-7xl">
              Bozorning savlati, <em className="italic text-saffron">endi onlaynda</em>.
            </h1>
            <p className="mt-6 max-w-md text-lg text-ink-soft">
              Texnikadan tortib uy-ro&apos;zg&apos;orgacha — halol narx, tez yetkazib berish,
              ortiqcha gap yo&apos;q.
            </p>
            <div className="mt-8 flex gap-10">
              <div>
                <div className="font-display text-3xl font-bold">{products.length}+</div>
                <div className="text-xs font-semibold uppercase tracking-widest text-ink-soft">
                  mahsulot
                </div>
              </div>
              <div>
                <div className="font-display text-3xl font-bold">4</div>
                <div className="text-xs font-semibold uppercase tracking-widest text-ink-soft">
                  bo&apos;lim
                </div>
              </div>
              <div>
                <div className="font-display text-3xl font-bold">24/7</div>
                <div className="text-xs font-semibold uppercase tracking-widest text-ink-soft">
                  xizmat
                </div>
              </div>
            </div>
          </div>
          <div className="relative hidden h-72 md:block">
            <div className="absolute right-24 top-4 rotate-[-7deg] rounded-2xl bg-saffron px-7 py-9 shadow-[8px_10px_0_rgba(29,24,18,0.9)]">
              <div className="font-display text-2xl font-bold italic leading-tight text-paper">
                yangi
                <br />
                kolleksiya →
              </div>
            </div>
            <div className="absolute bottom-2 right-2 rotate-[5deg] rounded-2xl bg-pine px-6 py-7 shadow-[8px_10px_0_rgba(29,24,18,0.9)]">
              <div className="font-display text-xl font-bold italic text-paper">
                jumagacha
                <br />
                −20%
              </div>
            </div>
            <div className="absolute left-6 top-24 rotate-[2deg] rounded-full border-2 border-dashed border-ink px-5 py-3 font-display italic">
              halol savdo ✶
            </div>
          </div>
        </div>
      </section>

      <div className="rotate-[-1deg] scale-[1.02] overflow-hidden bg-ink py-3 text-paper">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap text-xs font-bold uppercase tracking-[0.3em]">
          {[...tickerItems, ...tickerItems].map((item, index) => (
            <span key={index} className="flex items-center gap-8">
              {item}
              <span className="text-saffron">✶</span>
            </span>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-6 pb-24 pt-14">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm font-semibold transition-all ${
                  category === c
                    ? "border-ink bg-ink text-paper"
                    : "border-line bg-transparent text-ink-soft hover:border-ink hover:text-ink"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Input
              allowClear
              prefix={<SearchOutlined />}
              placeholder="Qidirish..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full sm:w-56"
            />
            <Select
              value={sort}
              onChange={setSort}
              className="w-full sm:w-48"
              options={[
                { value: "yangi", label: "Avval yangilari" },
                { value: "arzon", label: "Narx: arzondan" },
                { value: "qimmat", label: "Narx: qimmatdan" },
              ]}
            />
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="py-20">
            <Empty description="Hech narsa topilmadi" />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onAdd={() => addToCart(p)}
                onView={() => setSelected(p)}
              />
            ))}
          </div>
        )}
      </section>

      <Modal open={!!selected} onCancel={() => setSelected(null)} footer={null} width="min(680px, 92vw)">
        {selected && (
          <div className="grid gap-6 pt-4 md:grid-cols-2">
            <img
              src={selected.image}
              alt={selected.name}
              className="h-64 w-full rounded-2xl object-cover"
            />
            <div className="flex flex-col">
              <Tag color={categoryColors[selected.category]} className="w-fit">
                {selected.category}
              </Tag>
              <h2 className="mt-2 font-display text-3xl font-semibold">{selected.name}</h2>
              <p className="mt-3 text-ink-soft">{selected.description}</p>
              <div className="mt-auto pt-6">
                <div className="font-display text-2xl font-bold">{formatPrice(selected.price)}</div>
                <div className="mb-3 text-xs text-ink-soft">Sotuvda: {selected.stock} ta</div>
                <Button
                  type="primary"
                  size="large"
                  block
                  icon={<ShoppingOutlined />}
                  disabled={selected.stock === 0}
                  onClick={() => {
                    addToCart(selected)
                    setSelected(null)
                  }}
                >
                  Savatga qo&apos;shish
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
