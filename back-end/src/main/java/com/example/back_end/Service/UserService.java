package com.example.back_end.Service;

import com.example.back_end.model.User;
import java.util.List;

public interface UserService {
    List<User> getUser();
    User getUserById(Long id);
    User createUser(User request);
    User login(User request);
    User updateUser(Long id, User request);
    void deleteUser(Long id);
}
