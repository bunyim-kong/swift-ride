package com.example.back_end.dto;

import java.math.BigDecimal;

import com.example.back_end.model.Booking.BookingStatus;

public record BookingResponse(
    Long id,
    Long userId,
    Long tripId,
    String bookNumber,
    BigDecimal totalAmount,
    BookingStatus status
) {}
