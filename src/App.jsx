import { useState } from 'react'
import { products } from './data/products.js'
import ProductCard from './components/ProductCard.jsx'

export default function App() {
  const [cart, setCart] = useState([])
  const total = cart.reduce((sum, p) => sum + p.price, 0)

  return (
    <>
      <header className="header">
        <div className="container header__inner">
          <span className="logo">🪑 Столы&nbsp;и&nbsp;Точка</span>
          <span className="cart" aria-live="polite">
            Корзина: {cart.length}
            {cart.length > 0 && ` · ${total.toLocaleString('ru-RU')} ₸`}
          </span>
        </div>
      </header>

      <main className="container">
        <h1 className="title">Каталог столов</h1>
        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={(item) => setCart((c) => [...c, item])} />
          ))}
        </div>
      </main>

      <footer className="footer container">Демо-магазин · данные вымышленные</footer>
    </>
  )
}
