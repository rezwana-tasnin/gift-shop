import { Link } from 'react-router-dom'
import ContentPage from '../components/ContentPage'

export default function PrivacyPage() {
  return (
    <ContentPage
      eyebrow="Legal"
      title="Privacy policy"
      intro="We collect only what we need to make and deliver your gifts — and we never sell your data."
      updated="1 December 2026"
    >
      <h2>Information we collect</h2>
      <ul>
        <li>Contact details you provide at checkout: name, email, phone and delivery address.</li>
        <li>Personalization details such as recipient names and messages.</li>
        <li>Account details if you create an account: name and email address.</li>
        <li>Basic, anonymous usage information to improve our website.</li>
      </ul>

      <h2>How we use it</h2>
      <p>
        We use your information to process and deliver orders, send order updates, respond to your messages and — only
        if you subscribe — send our monthly newsletter.
      </p>

      <h2>Cookies & local storage</h2>
      <p>
        Our website stores your shopping bag, wishlist, theme preference and sign-in state in your browser’s local
        storage so they persist between visits. We do not use advertising cookies. You can clear this data at any time
        from your browser settings.
      </p>

      <h2>Sharing</h2>
      <p>
        We share delivery details only with our courier partners to fulfil your order, and payment details are handled
        directly by our payment providers. We never sell or rent personal information.
      </p>

      <h2>Your rights</h2>
      <p>
        You can request a copy of your data, ask us to correct it or delete it entirely by emailing
        hello@giftshop.demo. We will respond within 14 days.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy? <Link to="/contact">Contact us</Link>.
      </p>
    </ContentPage>
  )
}
