package com.example.back_end.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.back_end.model.Route;

public interface RouteRepository extends JpaRepository<Route, Long>{
    
}
