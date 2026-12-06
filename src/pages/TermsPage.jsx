import { Link } from 'react-router-dom'
import ContentPage from '../components/ContentPage'

export default function TermsPage() {
  return (
    <ContentPage
      eyebrow="Legal"
      title="Terms & conditions"
      intro="The simple agreement between you and Gift Shop when you shop with us."
      updated="1 December 2026"
    >
      <h2>1. About these terms</h2>
      <p>
        By using giftshop.demo or placing an order, you agree to these terms. Please read them alongside our{' '}
        <Link to="/privacy">privacy policy</Link> and <Link to="/shipping">shipping & returns</Link> page.
      </p>

      <h2>2. Orders</h2>
      <p>
        An order is confirmed once you receive an order number. We reserve the right to cancel orders in cases of
        pricing errors, stock issues or suspected fraud, in which case any payment will be refunded in full.
      </p>

      <h2>3. Personalization</h2>
      <p>
        You are responsible for checking the spelling and content of any personalization. We will reproduce it exactly
        as entered. We may decline personalization that is offensive or infringes on others’ rights.
      </p>

      <h2>4. Pricing & payment</h2>
      <p>
        All prices are in Bangladeshi Taka (BDT) and include applicable taxes. Delivery fees are shown at checkout
        before you place your order.
      </p>

      <h2>5. Product images</h2>
      <p>
        We make every effort to display products accurately. Because items are handmade, small variations in colour,
        grain and finish are natural and are not considered defects.
      </p>

      <h2>6. Liability</h2>
      <p>
        Our liability for any order is limited to the amount paid for that order. Nothing in these terms limits rights
        you have under Bangladeshi consumer protection law.
      </p>

      <h2>7. Changes</h2>
      <p>
        We may update these terms from time to time. The version published on this page at the time of your order
        applies.
      </p>
    </ContentPage>
  )
}
