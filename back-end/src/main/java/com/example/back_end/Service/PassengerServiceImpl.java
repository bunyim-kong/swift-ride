package com.example.back_end.Service;

import com.example.back_end.Repository.PassengerRepository;
import com.example.back_end.Repository.BookingRepository;
import com.example.back_end.model.Passenger;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class PassengerServiceImpl implements PassengerService {
    private final PassengerRepository passengerRepository;
    private final BookingRepository bookingRepository;

    @Override
    public List<Passenger> getPassenger() {
        return passengerRepository.findAll();
    }

    @Override
    public Passenger getPassengerById(Long id) {
        return findPassenger(id);
    }

    @Override
    public Passenger createPassenger(Passenger input) {
        return passengerRepository.save(copyFields(new Passenger(), input));
    }

    @Override
    public Passenger updatePassenger(Long id, Passenger input) {
        Passenger passenger = findPassenger(id);
        if (passenger.getSeat() != null) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Manage reserved passengers through their booking");
        }
        return passengerRepository.save(copyFields(passenger, input));
    }

    @Override
    public void deletePassenger(Long id) {
        Passenger passenger = findPassenger(id);
        if (passenger.getSeat() != null) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Manage reserved passengers through their booking");
        }
        passengerRepository.delete(passenger);
    }

    private Passenger findPassenger(Long id) {
        return EntityLookup.find(passengerRepository, id, "Passenger");
    }

    private Passenger copyFields(Passenger passenger, Passenger input) {
        passenger.setBooking(EntityLookup.find(bookingRepository, input.getBooking() == null ? null : input.getBooking().getId(), "Booking"));
        passenger.setName(input.getName());
        passenger.setPrice(input.getPrice());
        passenger.setTicketNumber(input.getTicketNumber());
        passenger.setStatus(input.getStatus());
        passenger.setTrip(passenger.getBooking().getTrip());
        passenger.setBus(passenger.getTrip().getBus());
        return passenger;
    }

}
