# NavDev Sports operations

## Local preview

Use Node 24. Run `npm.cmd run dev` and open `/sports#sports-turf` or `/sports#partnerships`. Vite development and preview servers save requests to the current OS user's `.navdev-local/sports.sqlite` outside the website. Use fictitious details for local testing. Records persist between restarts. Keep the computer and its local user account private.

Run `npm.cmd run sports:desk` in another terminal. Open the private loopback link it prints on that computer. Keep the link private. Ctrl+C stops the desk. Use Refresh to see new records. This desk only shows local submissions.

## Staff workflow

1. Review the sport, address, date, start time in India, duration and headcount. Check the partner's venue and terms in ArenaZ. Use the approved staff account for the venue. The partner directory may have fewer venues than the public listings.
2. Contact the customer to agree availability, total cost and cancellation terms. If a slot is unavailable, offer alternatives. Never promise a slot on receipt of a request.
3. Book with the partner after agreement, using NavDev's authorised process. Enter the partner reference and mark the request confirmed. Send the customer the final confirmation separately. No automated payments or messages are performed here.
4. Route partnership leads to the relevant programmes team. Track contact, proposal and closure.

## Production CRM

Deploy the Vercel function in `api/sports-request.js` with the frontend. A static dist upload alone cannot deliver requests. Configure server environment variables on the deployment. Never use VITE-prefixed credentials.

- `NAVDEV_SPORTS_WEBHOOK` is the HTTPS CRM intake URL. Set `NAVDEV_SPORTS_TOKEN` for bearer auth. The handler fails closed when unconfigured. The CRM should acknowledge durable receipt with HTTP 2xx and a non-HTML response, and deduplicate retries by the Idempotency-Key header.
- Both request types send JSON with reference, created (UTC), status (Pending), kind, consent, name, phone, area and people. Booking includes game, facility, venue, venueId, date (YYYY-MM-DD), time (HH:mm), duration (minutes), timezone and fulfilment. Partnership includes partner, organisation, interest, email and notes. Numeric form values are strings. CRM staff handle live follow-up. No live records are stored in the preview desk.
- Optional `NAVDEV_SLOTS_URL` is an authorised HTTPS availability adapter. Add `NAVDEV_SLOTS_TOKEN` for bearer auth. GET receives venueId, game, date and duration. Return JSON such as `{"times":["17:00","17:30"]}` in Asia/Kolkata for that duration. The application intersects the feed with the configured request windows and checks again on submission. Even a live listing does not hold inventory. With no adapter, the picker offers preferred half-hour start times only.
- Verify participating venues, supported times, phone handling, CRM permissions, retention and anti-spam controls before accepting real enquiries. The current list in `src/sports-request.js` is based on public listings, not confirmed NavDev inventory. The photos illustrate sports. No prices are assumed.

## Venue references

- [MVM](https://playatarenaz.sportzvillage.com/arenaz-mvm-thiruneermalai)
- [Nathella Vidhyodaya](https://playo.co/venues/ambattur-chennai/arenaz-%40-nathella-vidhyodaya-ambattur-chennai)
- [SV High Global School](https://playo.co/venues/chennai/sports-leap-by-arenaz-arumbakkam-sv-high-global-school-chennai)
- [Tavya Sports Park](https://playo.co/venues/chennai/tavya-sports-park-by-arenaz-sholinganallur-international-village-school-chennai)
- [Shraddha Children's Academy](https://playo.co/venues/chennai/sports-leap-by-arenaz-kottivakkam-shraddha-childrens-academy-chennai)

