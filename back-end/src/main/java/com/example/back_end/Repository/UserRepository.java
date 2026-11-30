package com.example.back_end.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.back_end.model.User;

public interface UserRepository extends JpaRepository<User, Long>{
    
}
