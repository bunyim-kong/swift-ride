package com.example.back_end.Service;

import com.example.back_end.model.Payment;
import java.util.List;

public interface PaymentService {
    List<Payment> getPayment();
    Payment getPaymentById(Long id);
    Payment createPayment(Payment payment);
    Payment updatePayment(Long id, Payment payment);
    void deletePayment(Long id);
}
