package com.example.back_end.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.back_end.model.Bus;

public interface BusRepository extends JpaRepository<Bus, Long>{

    
}
