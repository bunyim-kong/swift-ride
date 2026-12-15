package com.example.back_end.Service;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.example.back_end.Repository.BookingRepository;
import com.example.back_end.model.Booking;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class BookingServiceImpl implements BookingService{
    private final BookingRepository bokkBookingRepository;

    @Override
    public List<Booking> getBooking() {
        return bokkBookingRepository.findAll();
    }

    @Override
    public Booking getBookingById(Long id) {
        return bokkBookingRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Booking not found"));
    }

    @Override
    @Transactional
    public Booking createBooking(Booking booking) {
        booking.setId(null);
        return bokkBookingRepository.save(booking);
    }

    @Override
    @Transactional
    public Booking updateBooking(Long id, Booking booking) {
        Booking existingBooking = getBookingById(id);
        existingBooking.setUser(booking.getUser());
        existingBooking.setTrip(booking.getTrip());
        existingBooking.setBookNumber(booking.getBookNumber());
        existingBooking.setTotalAmount(booking.getTotalAmount());
        existingBooking.setStatus(booking.getStatus());

        return bokkBookingRepository.save(existingBooking);
    }

    @Override
    @Transactional
    public void deleteBooking(Long id) {
        Booking booking = getBookingById(id);
        bokkBookingRepository.delete(booking);
    }
}
