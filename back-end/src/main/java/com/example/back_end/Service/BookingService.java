package com.example.back_end.Service;

import java.util.List;

import com.example.back_end.dto.BookingRequest;
import com.example.back_end.dto.BookingResponse;

public interface BookingService {
    List<BookingResponse> getBooking();
    BookingResponse getBookingById(Long id);
    BookingResponse createBooking(BookingRequest request);
    BookingResponse updateBooking(Long id, BookingRequest request);
    void deleteBooking(Long id);
}
