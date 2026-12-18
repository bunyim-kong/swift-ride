package com.example.back_end.Controller;

import com.example.back_end.model.User;
import com.example.back_end.Service.BookingService;
import com.example.back_end.model.Booking;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import static com.example.back_end.config.ApiAccessConfig.CURRENT_USER;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {
    private final BookingService bookingService;

    @GetMapping
    public List<Booking> getBooking(@RequestAttribute(CURRENT_USER) User user) {
        return bookingService.getBooking(user);
    }

    @GetMapping("/{id}")
    public Booking getBookingById(@PathVariable Long id, @RequestAttribute(CURRENT_USER) User user) {
        return bookingService.getBookingById(id, user);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Booking createBooking(@Valid @RequestBody Booking booking) {
        return bookingService.createBooking(booking);
    }

    @PostMapping("/reserve")
    @ResponseStatus(HttpStatus.CREATED)
    public Booking reserveBooking(@Valid @RequestBody Booking input,
                                      @RequestAttribute(CURRENT_USER) User user) {
        return bookingService.reserveBooking(input, user);
    }

    @PostMapping("/{id}/cancel")
    public Booking cancelBooking(@PathVariable Long id, @RequestAttribute(CURRENT_USER) User user) {
        return bookingService.cancelBooking(id, user);
    }

    @PutMapping("/{id}")
    public Booking updateBooking(@PathVariable Long id, @Valid @RequestBody Booking booking) {
        return bookingService.updateBooking(id, booking);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteBooking(@PathVariable Long id) {
        bookingService.deleteBooking(id);
    }
}
