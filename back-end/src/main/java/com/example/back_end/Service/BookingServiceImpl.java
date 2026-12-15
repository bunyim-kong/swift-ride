package com.example.back_end.Service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.example.back_end.Repository.BookingRepository;
import com.example.back_end.Repository.TripRepository;
import com.example.back_end.Repository.UserRepository;
import com.example.back_end.dto.BookingRequest;
import com.example.back_end.dto.BookingResponse;
import com.example.back_end.model.Booking;
import jakarta.persistence.EntityManagerFactory;
import jakarta.persistence.PersistenceUnitUtil;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class BookingServiceImpl implements BookingService {
    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;
    private final TripRepository tripRepository;
    private final EntityManagerFactory entityManagerFactory;

    @Override
    public List<BookingResponse> getBooking() {
        return bookingRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Override
    public BookingResponse getBookingById(Long id) {
        return toResponse(findBooking(id));
    }

    @Override
    public BookingResponse createBooking(BookingRequest request) {
        return saveBooking(new Booking(), request);
    }

    @Override
    public BookingResponse updateBooking(Long id, BookingRequest request) {
        return saveBooking(findBooking(id), request);
    }

    @Override
    public void deleteBooking(Long id) {
        bookingRepository.delete(findBooking(id));
    }

    private Booking findBooking(Long id) {
        return bookingRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Booking not found"));
    }

    private BookingResponse saveBooking(Booking booking, BookingRequest request) {
        var user = userRepository.findById(request.userId())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        var trip = tripRepository.findById(request.tripId())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Trip not found"));

        booking.setUser(user);
        booking.setTrip(trip);
        booking.setBookNumber(request.bookNumber());
        booking.setTotalAmount(request.totalAmount());
        booking.setStatus(request.status());
        return toResponse(bookingRepository.save(booking));
    }

    private BookingResponse toResponse(Booking booking) {
        PersistenceUnitUtil identifiers = entityManagerFactory.getPersistenceUnitUtil();
        return new BookingResponse(
            booking.getId(),
            (Long) identifiers.getIdentifier(booking.getUser()),
            (Long) identifiers.getIdentifier(booking.getTrip()),
            booking.getBookNumber(),
            booking.getTotalAmount(),
            booking.getStatus()
        );
    }
}
