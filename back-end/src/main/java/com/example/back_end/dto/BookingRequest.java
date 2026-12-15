package com.example.back_end.dto;

import java.math.BigDecimal;

import com.example.back_end.model.Booking.BookingStatus;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public record BookingRequest(
    @NotNull @Positive Long userId,
    @NotNull @Positive Long tripId,
    @Size(max = 255) String bookNumber,
    @Digits(integer = 8, fraction = 2) BigDecimal totalAmount,
    BookingStatus status
) {}
