# THALASSA — Website architecture & functional specification

## Product vision
A bilingual (Arabic/English) luxury beauty studio website and boutique inspired by Greek island architecture, Aegean light, natural stone and olive tones. The interface supports RTL/LTR and responsive layouts.

## Sitemap
- `/` Home / brand landing page
- `/services` Service catalogue: hair, nails, makeup, skincare and body care (23 bookable options across five categories)
- `/service/[id]` Service detail, price estimate, duration, related services and booking CTA
- `/booking` Appointment request flow (service, preferred specialist, date, time, customer details)
- `/shop` Product catalogue, search, category filter, price sorting, stock states
- `/product/[id]` Product detail, price, description, stock state, add to bag
- `/cart` Cart review, quantity changes, remove item, subtotal
- `/checkout` Delivery form and payment integration placeholder
- `/about` Story, philosophy and brand values
- `/gallery` Categorised work gallery
- `/contact` Contact details and enquiry form
- `/account` Customer sign-in interface placeholder
- `/admin` Admin dashboard visual prototype

## Shared UI
Sticky navigation, language toggle, shopping bag shortcut, booking CTA, responsive footer, consistent buttons, form fields, status states, and reduced-motion support.

## Functional behavior included in this frontend prototype
- Arabic/English UI toggle on inner pages; direction switches RTL/LTR.
- Product search, category filtering, price sorting and stock-aware add-to-cart.
- Cart state persisted in browser localStorage, quantity adjustment and removal.
- Service detail pages and booking form that builds an email enquiry.
- Contact form that opens a prefilled email enquiry.
- Checkout form validation and demo-only state; no payment is captured.
- Admin overview with clearly marked sample data.

## Production integrations still required
1. Backend/API and database for customers, products, inventory, bookings, orders, staff, offers and CMS content.
2. Authentication, password reset, session security and role-based admin authorization.
3. Booking availability service with server-side slot locking, service duration, staff schedules, cancellation and reminders.
4. Payment provider integration (e.g. Stripe) with server-side payment intents, webhook verification, refunds and tax/shipping calculation.
5. Server-side inventory reservation and order state transitions.
6. Transactional email/SMS provider and privacy/consent flows.
7. Real business address, phone, opening hours, social links, policies, prices, product ingredients and photography approvals.

## Suggested data model
- Customer(id, name, email, passwordHash, phone, createdAt)
- Address(id, customerId, line1, city, postalCode, country)
- Employee(id, name, role, active)
- Service(id, slug, category, nameAr, nameEn, descriptionAr, descriptionEn, basePrice, durationMinutes, active)
- Availability(id, employeeId, weekday, startTime, endTime, breakRules)
- Booking(id, customerId, serviceId, employeeId, startAt, endAt, status, quotedPrice, notes)
- Product(id, sku, slug, nameAr, nameEn, descriptionAr, descriptionEn, price, compareAtPrice, stock, category, active)
- Order(id, customerId, status, subtotal, shipping, discount, total, paymentStatus, createdAt)
- OrderItem(id, orderId, productId, quantity, unitPrice)
- Offer(id, code, type, value, startsAt, endsAt, usageLimit, active)
- GalleryItem(id, category, imageUrl, altAr, altEn, sortOrder, published)

## UX flows
- Booking: Service → preferred specialist → requested date/time → contact details → review → server availability check → confirmation.
- Purchase: Browse/search → product detail → bag → delivery details → shipping/tax → secure payment → verified webhook → order confirmation.
- Account: Sign in → dashboard → bookings/orders/addresses/favourites → edit profile.
- Admin: Secure sign-in → overview → manage services/products/bookings/orders/customers/staff/offers/content → reports.

## QA checklist
- Arabic and English content and correct RTL/LTR on mobile/tablet/desktop.
- Keyboard navigation, visible focus, labels, validation and accessible dialogs.
- Empty cart, sold-out product, invalid form, unavailable booking and payment failure states.
- No double booking; stock cannot go below zero; prices are recalculated server-side.
- Image optimisation, metadata, sitemap, robots, privacy/cookie notice and backups.
