package com.example.back_end.Service;

import com.example.back_end.Repository.BookingRepository;
import com.example.back_end.Repository.PassengerRepository;
import com.example.back_end.Repository.PaymentRepository;
import com.example.back_end.Repository.SeatRepository;
import com.example.back_end.Repository.TripRepository;
import com.example.back_end.Repository.UserRepository;
import com.example.back_end.model.Booking;
import com.example.back_end.model.Bus;
import com.example.back_end.model.Passenger;
import com.example.back_end.model.Payment;
import com.example.back_end.model.Seat;
import com.example.back_end.model.Trip;
import com.example.back_end.model.User;
import jakarta.transaction.Transactional;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
@Transactional
public class BookingServiceImpl implements BookingService {
    private static final ZoneId CAMBODIA = ZoneId.of("Asia/Phnom_Penh");

    private final BookingRepository bookingRepository;
    private final SeatRepository seatRepository;
    private final PassengerRepository passengerRepository;
    private final PaymentRepository paymentRepository;
    private final TripRepository tripRepository;
    private final UserRepository userRepository;

    @Override
    public List<Booking> getBooking(User user) {
        List<Booking> bookings = user.getRole() == User.Role.ADMIN
                ? bookingRepository.findAll(org.springframework.data.domain.Sort.by("id").descending())
                : bookingRepository.findByUser_IdOrderByIdDesc(user.getId());
        return bookings.stream().map(this::loadDetails).toList();
    }

    @Override
    public Booking getBookingById(Long id, User user) {
        Booking booking = findBooking(id);
        requireOwner(booking, user);
        return loadDetails(booking);
    }

    @Override
    public Booking createBooking(Booking input) {
        Booking booking = new Booking();
        copyFields(booking, input);
        if (booking.getBookNumber() == null || booking.getBookNumber().isBlank()) {
            booking.setBookNumber(newReference("SR"));
        }
        return loadDetails(bookingRepository.save(booking));
    }

    @Override
    public Booking updateBooking(Long id, Booking input) {
        Booking booking = findBooking(id);
        lockTrip(booking.getTrip().getId());
        if (passengerRepository.findByBooking_IdOrderById(id).stream().anyMatch(p -> p.getSeat() != null)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Use the cancel action for a seat reservation");
        }
        copyFields(booking, input);
        return loadDetails(bookingRepository.save(booking));
    }

    @Override
    public void deleteBooking(Long id) {
        Booking booking = findBooking(id);
        lockTrip(booking.getTrip().getId());
        paymentRepository.deleteByBooking_Id(id);
        passengerRepository.deleteByBooking_Id(id);
        bookingRepository.delete(booking);
    }

    @Override
    public List<Seat> getTripSeats(Long tripId) {
        Trip trip = EntityLookup.find(tripRepository, tripId, "Trip");
        Set<Long> reservedIds = new HashSet<>(passengerRepository.findReservedSeatIds(tripId));
        List<Seat> seats = seatRepository.findByBus_IdOrderBySeatRowAscSeatColumnAsc(trip.getBus().getId());
        boolean bookable = isBookable(trip);
        seats.forEach(seat -> seat.setAvailable(bookable && !reservedIds.contains(seat.getId())));
        return seats;
    }

    @Override
    public Booking reserveBooking(Booking input, User user) {
        if (input.getTripId() == null || input.getTripId() <= 0 || input.getSeatIds() == null
                || input.getSeatIds().isEmpty() || input.getSeatIds().size() > 12
                || input.getSeatIds().stream().anyMatch(id -> id == null || id <= 0)
                || input.getPassengerName() == null || input.getPassengerName().isBlank()
                || input.getPassengerName().strip().length() > 100) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Trip, 1 to 12 seats and passenger name are required");
        }
        Trip trip = lockTrip(input.getTripId());
        if (!isBookable(trip) || trip.getPrice() == null || trip.getPrice().signum() < 0) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "This trip is unavailable for booking");
        }

        Set<Long> seatIds = new HashSet<>(input.getSeatIds());
        if (seatIds.size() != input.getSeatIds().size()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "A seat may only be selected once");
        }
        List<Seat> seats = seatRepository.findAllById(seatIds);
        if (seats.size() != seatIds.size() || seats.stream().anyMatch(seat -> !seat.getBus().getId().equals(trip.getBus().getId()))) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Select seats assigned to this trip's bus");
        }
        if (passengerRepository.findReservedSeatIds(trip.getId()).stream().anyMatch(seatIds::contains)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "One or more seats were just booked");
        }

        Booking booking = new Booking();
        booking.setTrip(trip);
        booking.setUser(EntityLookup.find(userRepository, user.getId(), "User"));
        booking.setBookNumber(newReference("SR"));
        booking.setTotalAmount(trip.getPrice().multiply(BigDecimal.valueOf(seats.size())));
        booking.setStatus(Booking.BookingStatus.BOOKED);
        bookingRepository.save(booking);

        List<Passenger> passengers = passengerRepository.saveAll(seats.stream()
                .map(seat -> makePassenger(booking, seat, input.getPassengerName().strip()))
                .toList());

        Payment payment = new Payment();
        payment.setBooking(booking);
        payment.setAmount(booking.getTotalAmount().doubleValue());
        payment.setMethod(Payment.PaymentMethod.CASH);
        payment.setStatus(Payment.PaymentStatus.PENDING);
        paymentRepository.save(payment);
        return attachDetails(booking, passengers, List.of(payment));
    }

    @Override
    public Booking cancelBooking(Long id, User user) {
        Booking booking = findBooking(id);
        requireOwner(booking, user);
        if (booking.getStatus() == Booking.BookingStatus.CANCEL) {
            return loadDetails(booking);
        }
        Trip trip = lockTrip(booking.getTrip().getId());
        if (trip.getDepartureAt() == null || !trip.getDepartureAt().isAfter(LocalDateTime.now(CAMBODIA))) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Bookings can only be cancelled before departure");
        }
        List<Payment> payments = paymentRepository.findByBooking_IdOrderById(id);
        if (payments.stream().anyMatch(payment -> payment.getStatus() == Payment.PaymentStatus.PAID
                || payment.getStatus() == Payment.PaymentStatus.DONE)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Contact SwiftRide to cancel a paid booking");
        }
        List<Passenger> passengers = passengerRepository.findByBooking_IdOrderById(id);
        passengers.forEach(passenger -> passenger.setStatus(Passenger.PassengerStatus.CANCEL));
        booking.setStatus(Booking.BookingStatus.CANCEL);
        return attachDetails(booking, passengers, payments);
    }

    private void copyFields(Booking booking, Booking input) {
        booking.setUser(EntityLookup.find(userRepository, input.getUser() == null ? null : input.getUser().getId(), "User"));
        booking.setTrip(EntityLookup.find(tripRepository, input.getTrip() == null ? null : input.getTrip().getId(), "Trip"));
        booking.setBookNumber(input.getBookNumber() == null ? booking.getBookNumber() : input.getBookNumber());
        booking.setTotalAmount(input.getTotalAmount());
        booking.setStatus(input.getStatus() == null ? Booking.BookingStatus.BOOKED : input.getStatus());
    }

    private Passenger makePassenger(Booking booking, Seat seat, String name) {
        Passenger passenger = new Passenger();
        passenger.setTrip(booking.getTrip());
        passenger.setBooking(booking);
        passenger.setBus(booking.getTrip().getBus());
        passenger.setSeat(seat);
        passenger.setName(name);
        passenger.setPrice(booking.getTrip().getPrice().doubleValue());
        passenger.setTicketNumber(newReference("TKT"));
        passenger.setStatus(Passenger.PassengerStatus.CONFIRM);
        return passenger;
    }

    private Booking findBooking(Long id) {
        return EntityLookup.find(bookingRepository, id, "Booking");
    }

    private Trip lockTrip(Long id) {
        return tripRepository.findTripForUpdate(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Trip not found"));
    }

    private Booking loadDetails(Booking booking) {
        return attachDetails(booking, passengerRepository.findByBooking_IdOrderById(booking.getId()),
                paymentRepository.findByBooking_IdOrderById(booking.getId()));
    }

    private Booking attachDetails(Booking booking, List<Passenger> passengers, List<Payment> payments) {
        booking.setPassengers(passengers);
        booking.setPayments(payments);
        return booking;
    }

    private boolean isBookable(Trip trip) {
        return trip.getStatus() == null && (trip.getBus().getStatus() == null || trip.getBus().getStatus() == Bus.BusStatus.ACTIVE)
                && trip.getDepartureAt() != null && trip.getDepartureAt().isAfter(LocalDateTime.now(CAMBODIA));
    }

    private void requireOwner(Booking booking, User user) {
        if (user.getRole() != User.Role.ADMIN && !booking.getUser().getId().equals(user.getId())) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Booking not found");
        }
    }

    private String newReference(String prefix) {
        return prefix + "-" + UUID.randomUUID().toString().replace("-", "").toUpperCase(java.util.Locale.ROOT);
    }
}
