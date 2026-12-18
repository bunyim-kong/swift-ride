-- Run once on an existing schema after confirming seats.id is a signed BIGINT.
ALTER TABLE passengers
    ADD COLUMN seat_id BIGINT NULL,
    ADD CONSTRAINT fk_passengers_seat FOREIGN KEY (seat_id) REFERENCES seats (id);
