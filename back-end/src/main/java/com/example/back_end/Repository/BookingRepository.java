package com.example.back_end.Repository;


import org.springframework.data.jpa.repository.JpaRepository;
import com.example.back_end.model.Booking;

public interface BookingRepository extends JpaRepository<Booking, Long>{

}
