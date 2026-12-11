# Defence Fencing LTD website

A one-page website for Defence Fencing LTD, a fencing contractor covering
Nottingham and Loughborough. Built with Next.js (App Router), React, TypeScript
and Tailwind CSS.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build && npm start
```

## Before launch

Copy `.env.example` to `.env.local`, or set the same variables with your host.
Rebuild after changing them.

1. **Domain.** Set `NEXT_PUBLIC_SITE_URL`. Until then the site is treated as a
   preview: it carries a `noindex` tag and leaves out the canonical URL and
   sitemap entry.
2. **Quote form.** Connect one destination (see below).
3. **Services and styles.** Confirm both lists with the owner.
4. **Photos.** Replace the stock images with real projects.
5. **Privacy notice.** The form collects personal data, so the business needs a
   privacy notice. None has been written for it.

### Connecting the quote form

**Email, through [Resend](https://resend.com)**

1. Create an account and verify the website's domain.
2. Create an API key and set it as `RESEND_API_KEY`.
3. Set `CONTACT_TO_EMAIL` to the inbox that should receive enquiries.
4. Set `CONTACT_FROM_EMAIL` to an address on the verified domain.

**Any service that accepts a JSON POST** (Formspree, Zapier, Make, a CRM)

1. Set `CONTACT_WEBHOOK_URL` to the address the service gives you.
2. It receives `name`, `phone`, `email`, `postcode`, `service`, `length`,
   `description` and, if a photo was added, `photo` with a `filename` and
   base64 `content`. Check the service accepts a body of about 1.3 MB.

Send a test enquiry with a photo afterwards. With neither option set, the form
tells the visitor that nothing was sent and offers the phone number instead.

The form has a hidden spam trap but no rate limiting. Add that at the host or
firewall if spam becomes a problem.

## Editing content

| What | Where |
| --- | --- |
| Phone, rating, areas, "why choose us", process steps | `src/content/business.ts` |
| Services | `src/content/services.ts` |
| Fencing styles | `src/content/fence-styles.ts` |
| Portfolio | `src/content/projects.ts` |
| Photo credits | `src/content/photo-credits.ts` |
| Colours, type, spacing | `src/app/globals.css` |

**Services.** The services section, quote form, footer and search data all read
the same list. The three shortcuts under the hero, in
`src/components/hero.tsx`, refer to services by `id`.

**Fencing styles.** These are examples, not a confirmed product list. Delete what
the business doesn't offer and set `confirmed: true` on the rest. The "examples"
note disappears once every entry is confirmed.

**Rating.** The score and review count sit together in `business.ts`. The score
is also in the meta description in `src/app/layout.tsx`.

**Reviews.** `verifiedReviews` in `business.ts` is empty because the review text
could not be verified. Add real reviews, word for word, with a link to the
original and they appear on the page.

## Replacing photos

Photos are in `src/assets/images/`, in `brand`, `services`, `styles` and
`projects`. Save a new JPG over an existing file, keeping its name, then:

1. Update its `alt` text, and `focus` if the crop needs moving.
2. Delete its entry in `photo-credits.ts`.
3. For portfolio photos of real Defence Fencing jobs, set `illustrative: false`.
   The "Illustrative" labels and notices go when none are left.

Landscape images at least 2000px wide work best. The hero also has a tall crop
for phones, `brand/hero-portrait.jpg`. The image used when the site is shared is
`src/app/opengraph-image.jpg`.

Several photos are licensed CC BY, which requires the credit on `/photo-credits`
for as long as they are used.
