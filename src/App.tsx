import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom"

import Dashboard from "./pages/Dashboard"
import Products from "./pages/Products"

import useInventory from "./hooks/useInventory"

export default function App() {
  const inventory = useInventory()

  return (
    <BrowserRouter>
      <nav className="bg-gray-800 text-white p-4 flex gap-4">
        <Link to="/">Dashboard</Link>

        <Link to="/products">
          Products
        </Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <Dashboard
              products={inventory.products}
            />
          }
        />

        <Route
          path="/products"
          element={
            <Products
              products={inventory.products}
              addProduct={
                inventory.addProduct
              }
              updateQuantity={
                inventory.updateQuantity
              }
              deleteProduct={
                inventory.deleteProduct
              }
            />
          }
        />
      </Routes>
    </BrowserRouter>
  )
}