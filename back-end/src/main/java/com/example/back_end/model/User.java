package com.example.back_end.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.Table;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Entity 
@Table (name = "users")
@Getter
@Setter
public class User {
    @Id
    @GeneratedValue (strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column (nullable = false)
    private String name;

    @Enumerated(EnumType.STRING)
    @Column (name = "role", nullable = false)
    private Role role = Role.USER;

    public enum Role {
        ADMIN,
        USER
    }

    @NotBlank
    @Column ( name = "phone_num", unique = true, nullable = false)
    private String phoneNumber;

    @NotBlank
    @Email
    @Column (unique = true, nullable = false)
    private String email;

    @JsonProperty(value = "password", access = JsonProperty.Access.WRITE_ONLY)
    @Column (name = "password", nullable = false)
    private String password;

}
