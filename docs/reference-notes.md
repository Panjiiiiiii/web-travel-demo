# Reference notes (patterns adopted)

Summary of what was studied before building, written in my own words. No layout, wording,
images, prices, branding or code was copied, and none of these brands appear on the site.

## Access during research (28 Nov 2026)

| Reference | Result |
| --- | --- |
| Long-form Indonesian route guide (id.trip.com, Surabaya–Malang) | Read in full (HTML, headings, JSON-LD) |
| Door-to-door shuttle home page (cititrans.id) | Redirects to another domain outside the sandbox allowlist; not read |
| Route facts page (12go.asia, Surabaya–Malang) | Returned a bot-protection challenge (HTTP 202, empty body); not read |
| Private transfer page (klook.com) | HTTP 403 bot protection; not read |
| Activity listing page (traveloka.com) | HTTP 403 bot protection; not read |

For the pages that could not be fetched, the patterns below are based on the
well-known, generic conventions of intercity shuttle and transfer listings, not on
their content.

## Patterns observed in the route guide (fetched)

- **Title formula:** `<Origin> ke <Destination>: <options>, <route>, & <price>` plus brand.
  The meta description repeats the main keyword and lists what the reader will learn (route, duration, price, tips).
- **Self-referencing canonical** on every page.
- **One H1**, followed by H2 sections (ways to travel, toll route, stopovers, reasons to go, tips, FAQ)
  with H3 sub-items under each.
- **FAQ as H3 questions** at the end, answering concrete queries: distance, best transport, duration, toll road.
- **JSON-LD:** `Article` with `author` and `publisher` (`Organization`).

## Patterns adopted on our site

- **Route pages** (`/travel-reguler/[rute]`) are built as a fact sheet first, story second.
  Order: H1 with the route name, a short intro, price, and two CTAs above the fold.
  Then a facts grid (price, duration, distance, vehicle), departure times, pickup and drop-off areas,
  the booking form, route-specific FAQ, other routes, and related articles.
- **Title formula** for routes: `Travel Malang ke <Kota> | Maju Jaya Tour & Travel` (under 60 characters).
  The description includes price, duration and frequency, and ends with the CTA.
- **FAQ phrased as real search questions**: "Berapa lama…", "Apakah bisa dijemput di…", "Lewat mana…".
  Questions use H3 inside native `<details>`, so the content is in the HTML without JavaScript.
- **Charter page**: one card per vehicle (capacity, best use, features, price per day) plus
  clear "included / not included" lists. These lists are the most common source of confusion in charter bookings.
- **Tour listing / detail**: date and duration above the H1, price, a remaining-seat indicator (scarcity),
  a timeline itinerary, included / excluded / what-to-bring lists, then FAQ and other trips.
- **Blog** follows the long-form guide model: one H1, numbered H2 tips, lists, a conclusion,
  author and dates, and contextual links to related routes and trips.
- **Internal linking**: route ↔ route, route → charter / open trip, route → blog, blog → routes / trips,
  breadcrumbs on every inner page, and footer links to all routes.
- **Structured data**: `TravelAgency` (home), `BreadcrumbList` (inner pages), `Service` + `Offer` with IDR
  prices (routes, charter, open trips), and `Article` (blog). `FAQPage` was deliberately not used because Google
  limits FAQ rich results to authoritative government and health sites. Self-serving `Review` / `AggregateRating`
  is also not used.
- **Booking flow**: a short form leads to a prefilled WhatsApp message. This matches how small Indonesian travel
  operators actually confirm seats (admin chat), with no account or payment step.
