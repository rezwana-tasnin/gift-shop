# Gift Shop

<p align="center">
  <img src="docs/previews/logo.png" alt="Gift Shop logo" width="88" />
</p>

<p align="center">
  <strong>Personalized celebration gifts</strong> — a modern gift studio storefront<br/>
  thoughtfully made for Bangladesh · demo e‑commerce experience
</p>

<p align="center">
  <img src="docs/previews/home-light.jpg" alt="Gift Shop home — light mode" width="100%" />
</p>

**Gift Shop** is a full frontend e‑commerce demo for personalized keepsakes — birthday boxes, vow books, wax seals, journals and more. Browse by occasion, personalize a gift, add it to a cart drawer, check out with COD / bKash / Nagad, and track a fake order. Light + dark mode, page transitions, skeletons and loaders throughout.

> Demo only — nothing is charged, no real payments or emails are sent.

---

## Preview

### Home · light & dark

| Light | Dark |
| :---- | :--- |
| <img src="docs/previews/home-light.jpg" alt="Home light" /> | <img src="docs/previews/home-dark.jpg" alt="Home dark" /> |

Full‑bleed hero, occasion tiles, featured keepsakes and a how‑it‑works section.

### Shop

<img src="docs/previews/shop.jpg" alt="Shop — all gifts with filters" width="100%" />

Category pills, search, sort and a 14‑product grid with hover image swap + wishlist.

### Product detail

<img src="docs/previews/product.jpg" alt="Product detail page" width="100%" />

Gallery with zoom, colour variants, personalization + live preview, reviews, related products.

### Cart drawer

<img src="docs/previews/cart-drawer.jpg" alt="Slide-out cart drawer" width="100%" />

Slide‑out bag with free‑delivery progress, quantity loaders and checkout CTA.

### Checkout

<img src="docs/previews/checkout.jpg" alt="Checkout page" width="100%" />

Contact, Dhaka delivery zones, gift wrap + ribbon colour, payment choice and order summary.

### Sign in

<img src="docs/previews/login.jpg" alt="Sign in page" width="100%" />

Fake auth — login, signup, forgot password. Any email + 6+ character password works.

### Our story

<img src="docs/previews/about.jpg" alt="About / Our story page" width="100%" />

Studio story, beliefs and brand photography.

---

## Features

- **Catalog** — 14 products across 6 occasions (Birthday, Anniversary, Wedding, Graduation, Friendship, Thank You), each with 2 matched photos, variants, reviews and care details
- **Personalization** — recipient name + wish saved on the cart line, with a live preview on the product page
- **Cart drawer** — free‑shipping progress, fake loaders, persists in `localStorage`
- **Orders** — place order → confirmation → `/orders` history + `/track-order`
- **Auth (demo)** — login / signup / forgot password; protected `/account` and `/orders`
- **Theme** — system / light / dark, no flash on load
- **Motion** — page transitions, scroll reveals, hover effects (respects `prefers-reduced-motion`)
- **Polish** — skeletons, toasts, cookie notice, newsletter, breadcrumbs, 404, FAQ, shipping, privacy, terms

---

## Tech stack

| | |
| --- | --- |
| UI | React 19 · Vite 8 · Tailwind CSS v4 |
| Routing | React Router 7 |
| Motion | Framer Motion |
| Icons | Lucide React |
| State | React Context + `localStorage` (cart, wishlist, auth, orders, theme) |

---

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

```bash
npm run build    # production build → dist/
npm run preview  # preview the build
```

### Demo tips

| Action | How |
| --- | --- |
| Sign in | Any email + password with **6+** characters |
| Theme | Sun / moon toggle in the navbar |
| Free delivery | Cart subtotal over **৳3,000** |
| Track order | Use an order id like `GS-XXXXXX` from confirmation |

---

## Project map

```
src/
  components/     # Navbar, HomeHero, CartDrawer, ProductCard, Gallery…
  context/        # Theme, Cart, Wishlist, Auth, Orders, Toast
  data/           # products + categories
  pages/          # Home, Shop, PDP, Checkout, Auth, About, Legal…
  hooks/          # useFakeLoading, useLocalStorage, useOverlay
public/
  images/         # hero, about, auth + product photos
  icons/          # app icon + favicon
docs/previews/    # README screenshots
```

---

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/shop` | Shop (filters via `?category=` `?q=` `?sort=`) |
| `/product/:id` | Product detail |
| `/checkout` | Checkout |
| `/order/:id` | Order confirmation |
| `/orders` | Order history *(signed in)* |
| `/track-order` | Track an order |
| `/wishlist` | Wishlist |
| `/account` | Account *(signed in)* |
| `/login` `/signup` `/forgot-password` | Auth |
| `/about` `/contact` `/faq` `/shipping` | Content |
| `/privacy` `/terms` | Legal |
| `*` | 404 |

---

<p align="center">
  <sub>Crafted for Rezwana Tasnin Mastura · Gift Shop studio, Dhaka</sub>
</p>
