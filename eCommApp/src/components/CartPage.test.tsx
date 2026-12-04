import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import { CartPage } from '../components/CartPage'
import { CartProvider } from '../context/CartContext'
import type { CartItem } from '../types'

function renderCart(items: CartItem[]) {
  return render(
    <CartProvider initialItems={items}>
      <CartPage />
    </CartProvider>,
  )
}

afterEach(() => {
  cleanup()
})

describe('CartPage', () => {
  it('displays checkout button when cart has items', () => {
    renderCart([
      {
        id: 'apple-honeycrisp',
        name: 'Honeycrisp Apples',
        description: 'Crisp apples, perfect for snacks and desserts.',
        price: 4.5,
        category: 'Fruit',
        quantity: 1,
      },
    ])

    expect(screen.getByText('Honeycrisp Apples')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Checkout' })).toBeInTheDocument()
  })

  it('opens and closes checkout modal when cancel is clicked', async () => {
    const user = userEvent.setup()
    renderCart([
      {
        id: 'orange-valencia',
        name: 'Valencia Oranges',
        description: 'Sweet oranges ideal for fresh juice.',
        price: 5.25,
        category: 'Citrus',
        quantity: 1,
      },
    ])

    await user.click(screen.getByRole('button', { name: 'Checkout' }))
    expect(screen.getByRole('dialog', { name: 'Checkout dialog' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(screen.queryByRole('dialog', { name: 'Checkout dialog' })).not.toBeInTheDocument()
  })
})
