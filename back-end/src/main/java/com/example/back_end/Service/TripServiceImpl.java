package com.example.back_end.Service;

import com.example.back_end.Repository.TripRepository;
import com.example.back_end.Repository.PassengerRepository;
import com.example.back_end.Repository.BusRepository;
import com.example.back_end.Repository.RouteRepository;
import com.example.back_end.model.Trip;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.Objects;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class TripServiceImpl implements TripService {
    private final TripRepository tripRepository;
    private final BusRepository busRepository;
    private final RouteRepository routeRepository;
    private final PassengerRepository passengerRepository;

    @Override
    public List<Trip> getTrip() {
        return tripRepository.findAll();
    }

    @Override
    public Trip getTripById(Long id) {
        return findTrip(id);
    }

    @Override
    public Trip createTrip(Trip input) {
        return tripRepository.save(copyFields(new Trip(), input));
    }

    @Override
    public Trip updateTrip(Long id, Trip input) {
        Trip trip = tripRepository.findTripForUpdate(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Trip not found"));
        Long newBusId = input.getBus() == null ? null : input.getBus().getId();
        if (!Objects.equals(trip.getBus().getId(), newBusId)
                && passengerRepository.existsByTrip_IdAndSeatIsNotNull(id)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "This trip already has seat reservations");
        }
        return tripRepository.save(copyFields(trip, input));
    }

    @Override
    public void deleteTrip(Long id) {
        Trip trip = findTrip(id);
        tripRepository.delete(trip);
    }

    @Override
    public List<Trip> searchTrips(String from, String to, LocalDate date) {
        LocalDateTime now = LocalDateTime.now(ZoneId.of("Asia/Phnom_Penh"));
        LocalDateTime start = date == null || date.atStartOfDay().isBefore(now) ? now : date.atStartOfDay();
        LocalDateTime end = date == null ? now.plusYears(1) : date.plusDays(1).atStartOfDay();
        from = from == null || from.isBlank() ? null : from.strip();
        to = to == null || to.isBlank() ? null : to.strip();
        return tripRepository.searchTrips(from, to, start, end);
    }

    private Trip findTrip(Long id) {
        return EntityLookup.find(tripRepository, id, "Trip");
    }

    private Trip copyFields(Trip trip, Trip input) {
        validate(input);
        trip.setBus(EntityLookup.find(busRepository, input.getBus() == null ? null : input.getBus().getId(), "Bus"));
        trip.setRoute(EntityLookup.find(routeRepository, input.getRoute() == null ? null : input.getRoute().getId(), "Route"));
        trip.setTitle(input.getTitle());
        trip.setDescription(input.getDescription());
        trip.setService(input.getService());
        trip.setImageUrl(input.getImageUrl());
        trip.setTripType(input.getTripType());
        trip.setDepartureAt(input.getDepartureAt());
        trip.setArriveAt(input.getArriveAt());
        trip.setPrice(input.getPrice());
        trip.setAgenda(input.getAgenda());
        trip.setStatus(input.getStatus());
        return trip;
    }

    private void validate(Trip trip) {
        if (trip.getDepartureAt() == null || trip.getArriveAt() == null
                || !trip.getArriveAt().isAfter(trip.getDepartureAt())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Arrival must be after departure");
        }
        if (trip.getPrice() == null || trip.getPrice().signum() < 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "A non-negative trip price is required");
        }
    }
}
