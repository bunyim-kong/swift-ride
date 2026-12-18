package com.example.back_end.Repository;

import com.example.back_end.model.Trip;
import jakarta.persistence.LockModeType;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;

public interface TripRepository extends JpaRepository<Trip, Long> {
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select trip from Trip trip where trip.id = :id")
    Optional<Trip> findTripForUpdate(Long id);

    @Query("""
            select trip from Trip trip join trip.route route left join route.location origin
            where (trip.status is null or trip.status not in (CANCEL, COMPLETED))
              and (trip.bus.status is null or trip.bus.status = ACTIVE)
              and trip.departureAt >= :start and trip.departureAt < :end
              and (:origin is null or lower(origin.name) = lower(:origin) or lower(origin.province) = lower(:origin))
              and (:destination is null or lower(route.destination) = lower(:destination))
            order by trip.departureAt, trip.id
            """)
    List<Trip> searchTrips(String origin, String destination, LocalDateTime start, LocalDateTime end);
}
