package com.example.back_end.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.math.BigDecimal;
import java.util.List;
import jakarta.persistence.Transient;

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
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
@Entity
@Table(name = "booking")
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(optional = false)
    @JoinColumn(name = "trip_id", nullable = false)
    private Trip trip;

    @Column(name = "book_number")
    private String bookNumber;

    @Column(name = "total_amount", precision = 10, scale = 2)
    @PositiveOrZero
    private BigDecimal totalAmount;

    @Enumerated(EnumType.STRING)
    private BookingStatus status;

    @Transient
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private List<Passenger> passengers = List.of();

    @Transient
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private List<Payment> payments = List.of();

    @Transient
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private Long tripId;

    @Transient
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private List<Long> seatIds;

    @Transient
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private String passengerName;

    public enum BookingStatus {
        BOOKED,
        CANCEL
    }
}
