package com.example.back_end.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.Setter;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Getter
@Setter
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
@Entity
@Table(name = "payments")
public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    @JoinColumn(name = "booking_id", nullable = false)
    private Booking booking;

    public Long getBookingId() {
        return booking == null ? null : booking.getId();
    }

    @Column
    @NotNull
    @PositiveOrZero
    private Double amount;

    @Enumerated(EnumType.STRING)
    @NotNull
    private PaymentMethod method;

    public enum PaymentMethod {
        CASH,
        QR,
        VISA
    }

    @Enumerated(EnumType.STRING)
    @NotNull
    private PaymentStatus status;

    public enum PaymentStatus {
        PENDING,
        PAID,
        DONE
    }
}
