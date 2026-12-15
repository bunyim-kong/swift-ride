package com.example.back_end.Service;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import com.example.back_end.model.Seat;
import com.example.back_end.Repository.SeatRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class SeatServiceImpl implements SeatService {
    private final SeatRepository seatRepository;

    @Override
    public List<Seat> getSeat() {
        return seatRepository.findAll();
    }

    @Override
    public Seat getSeatById(Long id) {
        return seatRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Bus is not found"));
    }

    @Override
    @Transactional
    public Seat createSeat(Seat seat) {
        seat.setId(null);
        return seatRepository.save(seat);
    }

    @Override
    @Transactional
    public Seat updateSeat(Long id, Seat seat) {
        Seat existingSeat = getSeatById(id);
        existingSeat.setBus(seat.getBus());
        existingSeat.setSeatRow(seat.getSeatRow());
        existingSeat.setSeatColumn(seat.getSeatColumn());
        existingSeat.setSeatNumber(seat.getSeatNumber());

        return seatRepository.save(existingSeat);
    }

    @Override
    @Transactional
    public void deleteSeat(Long id) {
        Seat seat = getSeatById(id);
        seatRepository.delete(seat);
    }

}
