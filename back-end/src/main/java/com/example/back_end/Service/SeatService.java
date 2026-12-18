package com.example.back_end.Service;

import com.example.back_end.model.Seat;
import java.util.List;

public interface SeatService {
    List<Seat> getSeat();
    Seat getSeatById(Long id);
    Seat createSeat(Seat seat);
    Seat updateSeat(Long id, Seat seat);
    void deleteSeat(Long id);
}
