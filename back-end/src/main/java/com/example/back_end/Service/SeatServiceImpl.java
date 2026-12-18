package com.example.back_end.Service;

import com.example.back_end.Repository.SeatRepository;
import com.example.back_end.Repository.BusRepository;
import com.example.back_end.model.Seat;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class SeatServiceImpl implements SeatService {
    private final SeatRepository seatRepository;
    private final BusRepository busRepository;

    @Override
    public List<Seat> getSeat() {
        return seatRepository.findAll();
    }

    @Override
    public Seat getSeatById(Long id) {
        return findSeat(id);
    }

    @Override
    public Seat createSeat(Seat input) {
        return seatRepository.save(copyFields(new Seat(), input));
    }

    @Override
    public Seat updateSeat(Long id, Seat input) {
        Seat seat = findSeat(id);
        return seatRepository.save(copyFields(seat, input));
    }

    @Override
    public void deleteSeat(Long id) {
        Seat seat = findSeat(id);
        seatRepository.delete(seat);
    }

    private Seat findSeat(Long id) {
        return EntityLookup.find(seatRepository, id, "Seat");
    }

    private Seat copyFields(Seat seat, Seat input) {
        validate(input);
        seat.setBus(EntityLookup.find(busRepository, input.getBus() == null ? null : input.getBus().getId(), "Bus"));
        seat.setSeatRow(input.getSeatRow());
        seat.setSeatColumn(input.getSeatColumn());
        seat.setSeatNumber(input.getSeatNumber());
        return seat;
    }

    private void validate(Seat seat) {
        if (seat.getSeatRow() == null || seat.getSeatRow() < 1 || seat.getSeatColumn() == null
                || seat.getSeatColumn() < 1 || seat.getSeatNumber() == null || seat.getSeatNumber().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "A seat number, row and column are required");
        }
    }
}
