"use client"

import { useEffect, useState } from "react"
import { Button, Tag } from "antd"
import { ShoppingOutlined } from "@ant-design/icons"
import { Product } from "@/lib/types"
import { formatPrice } from "@/lib/format"

export const categoryColors: Record<string, string> = {
  Texnika: "geekblue",
  Kiyim: "volcano",
  "Uy-ro'zg'or": "green",
  Aksessuar: "gold",
}

export default function ProductCard({
  product,
  onAdd,
  onView,
}: {
  product: Product
  onAdd: () => void
  onView: () => void
}) {
  const fallback = `https://picsum.photos/seed/${product.id}/800/600`
  const [src, setSrc] = useState(product.image || fallback)

  useEffect(() => {
    setSrc(product.image || fallback)
  }, [product.image, fallback])

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-[#fffdf8] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-20px_rgba(29,24,18,0.35)]">
      <div className="relative h-56 cursor-pointer overflow-hidden" onClick={onView}>
        <img
          src={src}
          alt={product.name}
          onError={() => setSrc(fallback)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3">
          <Tag color={categoryColors[product.category]}>{product.category}</Tag>
        </span>
        {product.stock === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-ink/60">
            <span className="font-display text-xl italic text-paper">Tugagan</span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-5">
        <button
          onClick={onView}
          className="cursor-pointer text-left font-semibold text-ink transition-colors hover:text-saffron"
        >
          {product.name}
        </button>
        <p className="line-clamp-2 text-sm text-ink-soft">{product.description}</p>
        <div className="mt-auto flex items-end justify-between pt-4">
          <div>
            <div className="font-display text-xl font-semibold">{formatPrice(product.price)}</div>
            <div className="text-xs text-ink-soft">Sotuvda: {product.stock} ta</div>
          </div>
          <Button
            type="primary"
            icon={<ShoppingOutlined />}
            onClick={onAdd}
            disabled={product.stock === 0}
          >
            Savatga
          </Button>
        </div>
      </div>
    </article>
  )
}
