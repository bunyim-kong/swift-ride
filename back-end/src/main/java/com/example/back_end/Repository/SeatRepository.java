package com.example.back_end.Repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.example.back_end.model.Seat;

public interface SeatRepository extends JpaRepository<Seat, Long>{
    List<Seat> findByBus_IdOrderBySeatRowAscSeatColumnAsc(Long busId);
}
