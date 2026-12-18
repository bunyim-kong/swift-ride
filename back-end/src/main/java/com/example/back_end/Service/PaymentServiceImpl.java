package com.example.back_end.Service;

import com.example.back_end.Repository.PaymentRepository;
import com.example.back_end.Repository.BookingRepository;
import com.example.back_end.model.Payment;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class PaymentServiceImpl implements PaymentService {
    private final PaymentRepository paymentRepository;
    private final BookingRepository bookingRepository;

    @Override
    public List<Payment> getPayment() {
        return paymentRepository.findAll();
    }

    @Override
    public Payment getPaymentById(Long id) {
        return findPayment(id);
    }

    @Override
    public Payment createPayment(Payment input) {
        return paymentRepository.save(copyFields(new Payment(), input));
    }

    @Override
    public Payment updatePayment(Long id, Payment input) {
        Payment payment = findPayment(id);
        return paymentRepository.save(copyFields(payment, input));
    }

    @Override
    public void deletePayment(Long id) {
        Payment payment = findPayment(id);
        paymentRepository.delete(payment);
    }

    private Payment findPayment(Long id) {
        return EntityLookup.find(paymentRepository, id, "Payment");
    }

    private Payment copyFields(Payment payment, Payment input) {
        payment.setBooking(EntityLookup.find(bookingRepository, input.getBooking() == null ? null : input.getBooking().getId(), "Booking"));
        payment.setAmount(input.getAmount());
        payment.setMethod(input.getMethod());
        payment.setStatus(input.getStatus());
        return payment;
    }

}
