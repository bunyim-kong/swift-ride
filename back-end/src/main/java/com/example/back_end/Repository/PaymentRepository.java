package com.example.back_end.Repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.example.back_end.model.Payment;

public interface PaymentRepository extends JpaRepository<Payment, Long>{
    List<Payment> findByBooking_IdOrderById(Long bookingId);
    long deleteByBooking_Id(Long bookingId);
}
