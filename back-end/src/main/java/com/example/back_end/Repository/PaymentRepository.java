package com.example.back_end.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.back_end.model.Payment;

public interface PaymentRepository extends JpaRepository<Payment, Long>{
    
}
