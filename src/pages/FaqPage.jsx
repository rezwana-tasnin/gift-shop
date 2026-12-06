import { Link } from 'react-router-dom'
import ContentPage from '../components/ContentPage'
import Accordion, { AccordionItem } from '../components/ui/Accordion'
import Reveal from '../components/ui/Reveal'

const groups = [
  {
    title: 'Orders & personalization',
    items: [
      ['How long does personalization take?', 'Most personalized items are crafted within 1–2 business days before they ship.'],
      ['Can I preview my personalization?', 'Yes. Many products show a live preview on the product page as you type the name and message.'],
      ['Can I change my order after placing it?', 'Contact us within 2 hours of ordering and we’ll do our best to update it before crafting begins.'],
    ],
  },
  {
    title: 'Delivery',
    items: [
      ['Where do you deliver?', 'We deliver to all 64 districts in Bangladesh. Dhaka orders usually arrive in 1–2 days, the rest of the country in 3–5.'],
      ['Is delivery free?', 'Delivery is free on orders over ৳3,000. Otherwise it is ৳80 inside Dhaka and ৳150 outside.'],
      ['Can you deliver directly to the recipient?', 'Absolutely. Enter their address at checkout and we’ll leave the price off the packaging.'],
    ],
  },
  {
    title: 'Payment & returns',
    items: [
      ['Which payment methods do you accept?', 'Cash on delivery, bKash, Nagad and major debit/credit cards.'],
      ['What is your return policy?', 'Personalized items can be returned within 7 days if they arrive damaged or incorrect. Non-personalized items can be returned unused within 7 days.'],
    ],
  },
]

export default function FaqPage() {
  return (
    <ContentPage
      eyebrow="Help centre"
      title="Questions, answered"
      intro="Everything you might want to know about ordering, personalization and delivery."
    >
      <div className="space-y-12 pt-6">
        {groups.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.05}>
            <h2>{g.title}</h2>
            <Accordion>
              {g.items.map(([q, a]) => (
                <AccordionItem key={q} title={q}>
                  {a}
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        ))}
        <p>
          Still need help? <Link to="/contact">Get in touch</Link> — we reply within a few hours.
        </p>
      </div>
    </ContentPage>
  )
}
