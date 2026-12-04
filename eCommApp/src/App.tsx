import { useState } from 'react'
import './App.css'
import { CartPage } from './components/CartPage'
import { ProductList } from './components/ProductList'
import { useCart } from './context/CartContext'

function App() {
  const { totalItems } = useCart()
  const [activeView, setActiveView] = useState<'products' | 'cart'>('products')

  return (
    <main className="container">
      <header className="header">
        <div>
          <h1>The Daily Harvest</h1>
          <p>Fresh produce, delivered quickly.</p>
        </div>
        <nav className="nav-actions">
          <button
            className={activeView === 'products' ? 'is-active' : ''}
            onClick={() => setActiveView('products')}
          >
            Products
          </button>
          <button
            className={activeView === 'cart' ? 'is-active' : ''}
            onClick={() => setActiveView('cart')}
          >
            Cart ({totalItems})
          </button>
          <button>Contact Us</button>
        </nav>
      </header>

      {activeView === 'products' ? <ProductList /> : <CartPage />}
    </main>
  )
}

export default App

