package com.example.back_end.Service;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

final class EntityLookup {
    private EntityLookup() {}

    static <T> T find(JpaRepository<T, Long> repository, Long id, String name) {
        if (id == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, name + " ID is required");
        }
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, name + " not found"));
    }
}
