import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../../components/PageHero.jsx'
import FormField from '../../components/FormField.jsx'

const cartItems = [
  { name: 'Ultra Annual Membership', price: 199.0, qty: 1 },
  { name: 'Holora Performance Pack (Shirt, Bottle, Towel)', price: 0.0, qty: 1, note: 'Included with Ultra' },
]

const paymentMethods = [
  { id: 'card', label: 'Credit / Debit Card' },
  { id: 'paypal', label: 'PayPal' },
  { id: 'apple-pay', label: 'Apple Pay' },
]

export default function Checkout() {
  const [placed, setPlaced] = useState(false)
  const [method, setMethod] = useState('card')
  const [promo, setPromo] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0)
  const discount = promoApplied ? subtotal * 0.1 : 0
  const total = subtotal - discount
  const orderNumber = 'HOP-284617'

  function handlePromo(e) {
    e.preventDefault()
    setPromoApplied(promo.trim().length > 0)
  }

  function handlePlaceOrder(e) {
    e.preventDefault()
    setPlaced(true)
  }

  return (
    <>
      <PageHero eyebrow="Checkout" title="Order Summary" subtitle="Review your cart and complete your order." />
      <section className="section bg-white dark:bg-brand-night">
        <div className="container-page max-w-2xl">
          {placed ? (
            <div className="card text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-gold text-2xl font-black text-brand-purpledark">
                ✓
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-brand-purple dark:text-white">Order placed!</h2>
              <p className="mt-2 text-slate-600 dark:text-white/70">
                Order <span className="font-semibold text-brand-purple dark:text-brand-gold">#{orderNumber}</span> — this
                is a demo checkout, no payment was processed.
              </p>
              <div className="mx-auto mt-6 max-w-sm rounded-xl border border-slate-200 p-4 text-left text-sm dark:border-white/10">
                <div className="flex justify-between py-1">
                  <span className="text-slate-500 dark:text-white/60">Payment method</span>
                  <span className="font-semibold text-slate-800 dark:text-white/90">
                    {paymentMethods.find((m) => m.id === method)?.label}
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-500 dark:text-white/60">Total charged</span>
                  <span className="font-semibold text-slate-800 dark:text-white/90">${total.toFixed(2)}</span>
                </div>
              </div>
              <Link to="/account" className="btn-purple mt-6">
                <span>Go to Account</span>
              </Link>
            </div>
          ) : (
            <form onSubmit={handlePlaceOrder} className="space-y-6" noValidate>
              <div className="card">
                <h2 className="font-display text-lg font-bold text-brand-purple dark:text-white">Your Cart</h2>
                <div className="mt-4 divide-y divide-slate-200 dark:divide-white/10">
                  {cartItems.map((item) => (
                    <div key={item.name} className="flex items-center justify-between py-4">
                      <div>
                        <p className="font-semibold text-slate-800 dark:text-white/90">{item.name}</p>
                        {item.note && <p className="text-xs text-slate-500 dark:text-white/50">{item.note}</p>}
                      </div>
                      <p className="font-bold text-brand-purple dark:text-white">
                        {item.price === 0 ? 'Free' : `$${item.price.toFixed(2)}`}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-col gap-2 border-t border-slate-200 pt-4 dark:border-white/10 sm:flex-row">
                  <input
                    type="text"
                    value={promo}
                    onChange={(e) => setPromo(e.target.value)}
                    placeholder="Promo code"
                    className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20 dark:border-white/15 dark:bg-white/5 dark:text-white dark:placeholder:text-white/30"
                  />
                  <button type="button" onClick={handlePromo} className="btn-outline !border-brand-purple !text-brand-purple dark:!border-white/30 dark:!text-white">
                    <span>Apply</span>
                  </button>
                </div>
                {promoApplied && (
                  <p className="mt-2 text-xs font-semibold text-brand-purple dark:text-brand-gold">Promo code applied — 10% off (demo).</p>
                )}

                <div className="mt-4 space-y-1 border-t border-slate-200 pt-4 text-sm dark:border-white/10">
                  <div className="flex items-center justify-between text-slate-500 dark:text-white/60">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  {promoApplied && (
                    <div className="flex items-center justify-between text-slate-500 dark:text-white/60">
                      <span>Discount</span>
                      <span>-${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between pt-2 text-lg font-bold text-brand-purple dark:text-white">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="card">
                <h2 className="font-display text-lg font-bold text-brand-purple dark:text-white">Billing Details</h2>
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  <FormField id="billingName" label="Full Name" placeholder="Jane Doe" required />
                  <FormField id="billingEmail" label="Email Address" type="email" placeholder="you@example.com" required />
                  <div className="sm:col-span-2">
                    <FormField id="billingAddress" label="Billing Address" placeholder="123 Performance Street" required />
                  </div>
                  <FormField id="billingCity" label="City" placeholder="Doha" required />
                  <FormField id="billingPostcode" label="Postcode" placeholder="00000" />
                </div>
              </div>

              <div className="card">
                <h2 className="font-display text-lg font-bold text-brand-purple dark:text-white">Payment Method</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {paymentMethods.map((m) => (
                    <label
                      key={m.id}
                      className={`cursor-pointer rounded-xl border p-4 text-center text-sm font-semibold transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-gold ${
                        method === m.id
                          ? 'border-brand-purple bg-brand-purple/5 text-brand-purple dark:border-brand-gold dark:bg-brand-gold/10 dark:text-brand-gold'
                          : 'border-slate-200 text-slate-600 hover:border-brand-purple/40 dark:border-white/10 dark:text-white/70'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={m.id}
                        checked={method === m.id}
                        onChange={() => setMethod(m.id)}
                        className="sr-only"
                      />
                      {m.label}
                    </label>
                  ))}
                </div>
                {method === 'card' && (
                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <FormField id="cardNumber" label="Card Number" placeholder="4242 4242 4242 4242" />
                    </div>
                    <FormField id="cardExpiry" label="Expiry" placeholder="MM / YY" />
                    <FormField id="cardCvc" label="CVC" placeholder="123" />
                  </div>
                )}
              </div>

              <button type="submit" className="btn-purple w-full">
                <span>Complete Order — ${total.toFixed(2)}</span>
              </button>
              <p className="text-center text-xs text-slate-400 dark:text-white/40">
                This is a mock checkout for demonstration purposes only. No payment will be taken.
              </p>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
