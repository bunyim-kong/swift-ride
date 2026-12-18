package com.example.back_end.Controller;

import com.example.back_end.model.User;
import com.example.back_end.Service.UserService;
import com.example.back_end.config.SessionAccess;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import static com.example.back_end.config.ApiAccessConfig.CURRENT_USER;

@RestController
@RequestMapping("/api/session")
@RequiredArgsConstructor
public class SessionController {
    private final UserService userService;

    @GetMapping
    public User getSession(@RequestAttribute(CURRENT_USER) User user) {
        return user;
    }

    @PostMapping
    public User login(@RequestBody User input, HttpServletRequest request) {
        User user = userService.login(input);
        SessionAccess.signIn(request, user);
        return user;
    }

    @DeleteMapping
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void logout(HttpServletRequest request) {
        SessionAccess.signOut(request);
    }
}
