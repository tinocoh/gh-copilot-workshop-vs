import { products } from '../data/products'
import { useCart } from '../context/CartContext'

export function ProductList() {
  const { addToCart } = useCart()

  return (
    <section>
      <h2>Products</h2>
      <div className="card-grid">
        {products.map((product) => (
          <article className="card" key={product.id}>
            <p className="category">{product.category}</p>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <div className="card-footer">
              <span>${product.price.toFixed(2)}</span>
              <button onClick={() => addToCart(product)}>Add to cart</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

