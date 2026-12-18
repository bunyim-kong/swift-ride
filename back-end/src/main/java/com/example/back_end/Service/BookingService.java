package com.example.back_end.Service;

import com.example.back_end.model.Booking;
import com.example.back_end.model.Seat;
import com.example.back_end.model.User;
import java.util.List;

public interface BookingService {
    List<Booking> getBooking(User user);
    Booking getBookingById(Long id, User user);
    Booking createBooking(Booking booking);
    Booking updateBooking(Long id, Booking booking);
    void deleteBooking(Long id);
    List<Seat> getTripSeats(Long tripId);
    Booking reserveBooking(Booking input, User user);
    Booking cancelBooking(Long id, User user);
}
