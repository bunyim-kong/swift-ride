package com.example.back_end.Service;

import com.example.back_end.model.Booking;
import java.util.List;

public interface BookingService {
    List<Booking> getBooking();
    Booking getBookingById(Long id);
    Booking createBooking(Booking booking);
    Booking updateBooking(Long id, Booking booking);
    void deleteBooking(Long id);
}
