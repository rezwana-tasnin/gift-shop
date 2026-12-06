import { Link } from 'react-router-dom'
import ContentPage from '../components/ContentPage'

const rates = [
  ['Inside Dhaka', '1–2 business days', '৳80'],
  ['Outside Dhaka', '3–5 business days', '৳150'],
  ['Orders over ৳3,000', 'Same as above', 'Free'],
]

export default function ShippingPage() {
  return (
    <ContentPage
      eyebrow="Help centre"
      title="Shipping & returns"
      intro="How your gifts travel from our studio to their door — and what happens if something isn’t right."
      updated="1 December 2026"
    >
      <h2>Delivery rates</h2>
      <div className="mt-4 overflow-hidden rounded-2xl border border-line">
        <table className="w-full text-left text-sm">
          <thead className="bg-subtle text-ink">
            <tr>
              <th className="px-4 py-3 font-semibold">Destination</th>
              <th className="px-4 py-3 font-semibold">Timeline</th>
              <th className="px-4 py-3 font-semibold">Fee</th>
            </tr>
          </thead>
          <tbody>
            {rates.map((r) => (
              <tr key={r[0]} className="border-t border-line text-ink-soft">
                {r.map((c) => (
                  <td key={c} className="px-4 py-3">
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Crafting time</h2>
      <p>
        Personalized items are made to order and typically take 1–2 business days to craft before they are handed to
        our courier partners. You will receive an SMS and email once your order ships.
      </p>

      <h2>Tracking</h2>
      <p>
        Every order comes with an order number. You can check its progress at any time on our{' '}
        <Link to="/track-order">order tracking page</Link>.
      </p>

      <h2>Returns & exchanges</h2>
      <ul>
        <li>Personalized items can be returned within 7 days if they arrive damaged, defective or incorrect.</li>
        <li>Non-personalized items can be returned unused, in original packaging, within 7 days.</li>
        <li>Refunds are issued to your original payment method or bKash within 5 business days.</li>
      </ul>

      <h2>Damaged in transit?</h2>
      <p>
        Please send a photo to hello@giftshop.demo within 48 hours of delivery and we will send a replacement at no
        cost.
      </p>
    </ContentPage>
  )
}
