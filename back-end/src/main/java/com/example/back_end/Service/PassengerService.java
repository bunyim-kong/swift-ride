package com.example.back_end.Service;

import com.example.back_end.model.Passenger;
import java.util.List;

public interface PassengerService {
    List<Passenger> getPassenger();
    Passenger getPassengerById(Long id);
    Passenger createPassenger(Passenger passenger);
    Passenger updatePassenger(Long id, Passenger passenger);
    void deletePassenger(Long id);
}
