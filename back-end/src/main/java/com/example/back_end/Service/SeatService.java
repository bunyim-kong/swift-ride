package com.example.back_end.Service;

import java.util.List;

import com.example.back_end.model.Seat;

public interface SeatService {
    List<Seat> getSeat();
    Seat createSeat(Seat seat);
    Seat getSeatById(Long id);
    Seat updateSeat(Long id, Seat seat);
    void deleteSeat(Long id);
}
