package com.example.back_end.Service;

import com.example.back_end.Repository.UserRepository;
import com.example.back_end.model.User;
import jakarta.transaction.Transactional;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Locale;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
@Transactional
public class UserServiceImpl implements UserService {
    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    @Override
    public List<User> getUser() {
        return userRepository.findAll();
    }

    @Override
    public User getUserById(Long id) {
        return findUser(id);
    }

    @Override
    public User createUser(User request) {
        if (request.getPasswordHassh() == null || request.getPasswordHassh().isBlank()
                || request.getPasswordHassh().length() < 8
                || request.getPasswordHassh().getBytes(StandardCharsets.UTF_8).length > 72) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Use a password of at least 8 characters and at most 72 UTF-8 bytes");
        }
        User user = new User();
        user.setName(request.getName().strip());
        user.setPhoneNumber(request.getPhoneNumber().strip());
        user.setEmail(normalizeEmail(request.getEmail()));
        user.setRole(User.Role.USER);
        user.setPasswordHassh(passwordEncoder.encode(request.getPasswordHassh()));
        return userRepository.save(user);
    }

    @Override
    public User login(User request) {
        if (request.getEmail() == null || request.getEmail().length() > 254 || request.getPasswordHassh() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Email and password are required");
        }
        User user = userRepository.findByEmailIgnoreCase(normalizeEmail(request.getEmail())).orElse(null);
        if (user == null || user.getPasswordHassh() == null || user.getRole() == null
                || request.getPasswordHassh().getBytes(StandardCharsets.UTF_8).length > 72
                || !passwordEncoder.matches(request.getPasswordHassh(), user.getPasswordHassh())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
        }
        return user;
    }

    @Override
    public User updateUser(Long id, User request) {
        User user = findUser(id);
        user.setName(request.getName().strip());
        user.setPhoneNumber(request.getPhoneNumber().strip());
        user.setEmail(normalizeEmail(request.getEmail()));
        return userRepository.save(user);
    }

    @Override
    public void deleteUser(Long id) {
        userRepository.delete(findUser(id));
    }

    private User findUser(Long id) {
        return EntityLookup.find(userRepository, id, "User");
    }

    private String normalizeEmail(String email) {
        return email.strip().toLowerCase(Locale.ROOT);
    }
}
