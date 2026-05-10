import { useState } from "react"
import type { Product } from "../types"

interface Props {
  products: Product[]
  addProduct: (
    name: string,
    price: number,
    quantity: number
  ) => void

  updateQuantity: (
    id: number,
    change: number
  ) => void

  deleteProduct: (id: number) => void
}

export default function Products({
  products,
  addProduct,
  updateQuantity,
  deleteProduct,
}: Props) {
  const [name, setName] = useState("")
  const [price, setPrice] = useState(0)
  const [quantity, setQuantity] = useState(0)
  const [search, setSearch] = useState("")

  const filteredProducts = products.filter(
    (product) =>
      product.name
        .toLowerCase()
        .includes(search.toLowerCase())
  )

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault()

    if (!name) return

    addProduct(name, price, quantity)

    setName("")
    setPrice(0)
    setQuantity(0)
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        Products
      </h1>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 mb-6"
      >
        <input
          type="text"
          placeholder="ชื่อสินค้า"
          className="border p-2 rounded"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="ราคา"
          className="border p-2 rounded"
          value={price}
          onChange={(e) =>
            setPrice(Number(e.target.value))
          }
        />

        <input
          type="number"
          placeholder="จำนวน"
          className="border p-2 rounded"
          value={quantity}
          onChange={(e) =>
            setQuantity(Number(e.target.value))
          }
        />

        <button className="bg-blue-500 text-white p-2 rounded">
          เพิ่มสินค้า
        </button>
      </form>

      <input
        type="text"
        placeholder="ค้นหา..."
        className="border p-2 rounded mb-4 w-full"
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <div className="grid gap-4">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className={`border p-4 rounded-xl ${
              product.quantity === 0
                ? "bg-red-50"
                : "bg-white"
            }`}
          >
            <h2 className="font-bold text-xl">
              {product.name}
            </h2>

            <p>ราคา: {product.price}</p>

            <p>จำนวน: {product.quantity}</p>

            {product.quantity === 0 && (
              <p className="text-red-500">
                สินค้าหมด
              </p>
            )}

            <div className="flex gap-2 mt-4">
              <button
                onClick={() =>
                  updateQuantity(product.id, 1)
                }
                className="bg-green-500 text-white px-3 py-1 rounded"
              >
                +
              </button>

              <button
                onClick={() =>
                  updateQuantity(product.id, -1)
                }
                className="bg-yellow-500 text-white px-3 py-1 rounded"
              >
                -
              </button>

              <button
                onClick={() =>
                  deleteProduct(product.id)
                }
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                ลบ
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}