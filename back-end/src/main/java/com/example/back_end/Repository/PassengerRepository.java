package com.example.back_end.Repository;

import com.example.back_end.model.Passenger;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface PassengerRepository extends JpaRepository<Passenger, Long> {
    List<Passenger> findByBooking_IdOrderById(Long bookingId);
    long deleteByBooking_Id(Long bookingId);
    boolean existsByTrip_IdAndSeatIsNotNull(Long tripId);

    @Query("""
            select p.seat.id from Passenger p
            where p.trip.id = :tripId and p.seat is not null
              and p.booking.status = BOOKED and p.status = CONFIRM
            """)
    List<Long> findReservedSeatIds(Long tripId);
}
