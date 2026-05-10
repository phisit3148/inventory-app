import type { Product } from "../types"

interface Props {
  products: Product[]
}

export default function Dashboard({
  products,
}: Props) {
  const totalProducts = products.length

  const totalValue = products.reduce(
    (sum, product) =>
      sum + product.price * product.quantity,
    0
  )

  const outOfStock = products.filter(
    (product) => product.quantity === 0
  ).length

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-100 p-4 rounded-xl">
          <h2>จำนวนสินค้า</h2>
          <p>{totalProducts}</p>
        </div>

        <div className="bg-green-100 p-4 rounded-xl">
          <h2>มูลค่ารวม</h2>
          <p>{totalValue} บาท</p>
        </div>

        <div className="bg-red-100 p-4 rounded-xl">
          <h2>สินค้าหมด</h2>
          <p>{outOfStock}</p>
        </div>
      </div>
    </div>
  )
}