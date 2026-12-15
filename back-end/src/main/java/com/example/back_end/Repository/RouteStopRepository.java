package com.example.back_end.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.back_end.model.RouteStop;

public interface RouteStopRepository extends JpaRepository<RouteStop, Long>{
    
}
