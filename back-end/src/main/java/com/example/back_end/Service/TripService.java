package com.example.back_end.Service;

import com.example.back_end.model.Trip;
import java.time.LocalDate;
import java.util.List;

public interface TripService {
    List<Trip> getTrip();
    Trip getTripById(Long id);
    Trip createTrip(Trip trip);
    Trip updateTrip(Long id, Trip trip);
    void deleteTrip(Long id);
    List<Trip> searchTrips(String from, String to, LocalDate date);
}
