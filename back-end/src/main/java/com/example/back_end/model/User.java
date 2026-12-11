package com.example.back_end.model;

import jakarta.persistence.Table;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity 
@Table (name = "users")
public class User {
    @Id
    @GeneratedValue (strategy = GenerationType.IDENTITY)
    private Long id;

    @Column (nullable = false)
    private String name;

    @Enumerated(EnumType.STRING)
    @Column (name = "role")
    private Role role;

    public enum Role {
        ADMIN,
        USER
    }

    @Column ( name = "phone_num", unique = true, nullable = false)
    private String phoneNumber;

    @Column (unique = true, nullable = false)
    private String email;

    @Column (name = "password")
    private String passwordHassh;

}
