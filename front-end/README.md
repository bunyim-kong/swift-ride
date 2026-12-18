# SwiftRide frontend

Install dependencies with `npm ci`, then run `npm run dev` and open
[localhost:3000](http://localhost:3000).

The frontend forwards `/api/*` to the Spring backend at
`http://localhost:8081`. Set `SWIFTRIDE_API_URL` to use a different backend
origin before starting the dev server or building for deployment. The browser
uses same-origin requests so sign-in and reservations share the session
cookie. See the [backend README](../back-end/README.md) for MySQL setup.

Use `npm run lint` and `npm run build` to check the frontend. Trip inventory
and reservations come from the backend. Coach tickets can be downloaded from
My bookings. Pay at station is the supported payment method.
