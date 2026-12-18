# SwiftRide backend

Run with Java 25 and MySQL using `./mvnw spring-boot:run` from `back-end/`.
Set `DB_USERNAME` and `DB_PASSWORD` for your MySQL account. The defaults for
`DB_HOST`, `DB_PORT`, `DB_NAME`, and `SERVER_PORT` are
`localhost`, `3306`, `swift_ride_db`, and `8081`.

The backend validates the schema on startup. On an existing database, review
[`sql/add-passenger-seat.sql`](sql/add-passenger-seat.sql) before applying it.
The nullable column keeps existing passengers readable and records a seat for
each new reservation. For a new development database, create the empty database
in MySQL and set `DB_DDL_AUTO=update` for the initial startup.

## API

- Public reads are available for trips, locations, routes, route stops, buses,
  and seats. Use `GET /api/trips/search?from=Phnom%20Penh&to=Siem%20Reap&date=2026-12-20`
  and `GET /api/trips/{id}/seats` for trip-specific availability.
- Register with `POST /api/users` and sign in with `POST /api/session`. The
  responses establish a session cookie. Registration creates a `USER`.
  Provision staff by assigning `ADMIN` to a trusted account in MySQL.
- Send `X-SwiftRide-Request: 1` with write requests. To reserve, post
  `{"tripId":1,"seatIds":[2],"passengerName":"Full name"}` to
  `/api/bookings/reserve`. The API calculates the price and records a pending
  station payment. Cancel an unpaid reservation before departure with
  `POST /api/bookings/{id}/cancel`.
- Travellers can read their own bookings. Staff can access the other CRUD
  operations. Set `SESSION_COOKIE_SECURE=true` when serving over HTTPS.

## Tests

`./mvnw verify` uses an in-memory database. To run the same suite against
MySQL, set `TEST_DB_URL`, `TEST_DB_USERNAME`, `TEST_DB_PASSWORD`, and
`TEST_DB_DRIVER=com.mysql.cj.jdbc.Driver` for a dedicated test database.
The test profile creates and drops tables during the suite. Use an empty,
disposable database for this command.
