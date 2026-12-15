package com.example.back_end.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.back_end.model.Passenger;

public interface PassengerRepository extends JpaRepository<Passenger, Long>{
    
}
