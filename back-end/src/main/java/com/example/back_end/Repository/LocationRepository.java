package com.example.back_end.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.back_end.model.Location;

public interface LocationRepository extends JpaRepository<Location, Long>{
    
}
