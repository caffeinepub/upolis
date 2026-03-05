# Specification

## Summary
**Goal:** Build a premium dark-theme menswear e-commerce app for Upolis with core storefront pages, catalog browsing, product details, cart/checkout, wishlist, Internet Identity auth, and backend persistence.

**Planned changes:**
- Set up information architecture and client-side routing for: Home, Shop, Product Detail, About Us, Contact Us, Login/Signup, Cart, Checkout, with a consistent header/nav.
- Implement a coherent premium dark theme (minimal/masculine styling, subtle motion, clean product cards, responsive layout) including a bold “Upolis” wordmark treatment and usage of the slogan “Crafted for the Modern Man”.
- Add sample menswear catalog data (8–12 products across shirts, t-shirts, jeans, jackets) with ids/slugs, descriptions, pricing, sizes, images, and at least one discount/offer example.
- Build Home page sections: hero banner + tagline, discount strip, featured products, category tiles, size guide callout, newsletter signup (UI-only success), and footer.
- Build Shop page with product grid, client-side search, and filters for category, size, and price range, including quick add-to-cart and wishlist actions.
- Build Product Detail page with image gallery, size selection + validation, size guide access, add-to-cart, wishlist toggle, and reviews UI (add review when logged in).
- Implement cart and checkout flow: add/update/remove items, totals (subtotal/discount/total), shipping/contact form, order review, and a clearly labeled simulated payment step; show confirmation and clear/archive cart on demo order.
- Implement wishlist tied to authenticated user and persisted across navigation/reloads when logged in.
- Implement Login/Signup via Internet Identity; gate protected actions (wishlist, reviews, checkout/order placement) with prompts/redirects and show auth state in the header.
- Create About Us page with concise brand story/mission/positioning in a premium tone; create Contact Us page with validated form + success state and a responsive map placeholder.
- Add SEO-friendly structure: per-page titles/meta descriptions, semantic headings, and accessible navigation/forms with keyboard/focus support.
- Persist core commerce state in a single Motoko backend actor: product read APIs, per-user cart, wishlist, reviews, and demo orders keyed by authenticated principal.

**User-visible outcome:** Users can browse a dark-themed Upolis storefront, search/filter products, view product details with sizes and reviews, sign in with Internet Identity, add items to cart and wishlist with persistence, and complete a demo checkout with an order confirmation.
