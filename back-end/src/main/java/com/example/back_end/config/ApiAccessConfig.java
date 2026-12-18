package com.example.back_end.config;

import com.example.back_end.model.User;
import com.example.back_end.Service.UserService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.servlet.HandlerInterceptor;
import org.springframework.web.servlet.HandlerMapping;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
@RequiredArgsConstructor
public class ApiAccessConfig implements WebMvcConfigurer {
    public static final String CURRENT_USER = "currentUser";

    private static final List<String> PUBLIC_READS = List.of(
            "/api/buses", "/api/locations", "/api/routes", "/api/route-stops", "/api/trips", "/api/seats");
    private final UserService userService;

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(new HandlerInterceptor() {
            @Override
            public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
                String path = String.valueOf(request.getAttribute(HandlerMapping.BEST_MATCHING_PATTERN_ATTRIBUTE));
                String method = request.getMethod();
                boolean read = method.equals("GET") || method.equals("HEAD");

                if (read && PUBLIC_READS.stream().anyMatch(prefix -> within(path, prefix))) {
                    return true;
                }

                response.setHeader(HttpHeaders.CACHE_CONTROL, "no-store");

                if (!read && !"1".equals(request.getHeader("X-SwiftRide-Request"))) {
                    throw new ResponseStatusException(HttpStatus.FORBIDDEN, "SwiftRide request header required");
                }

                if (method.equals("POST") && (path.equals("/api/session") || path.equals("/api/users"))) {
                    return true;
                }

                Long userId = SessionAccess.userId(request);
                if (userId == null) {
                    throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Sign in to continue");
                }

                User user;
                try {
                    user = userService.getUserById(userId);
                } catch (ResponseStatusException exception) {
                    if (exception.getStatusCode() != HttpStatus.NOT_FOUND) {
                        throw exception;
                    }
                    SessionAccess.signOut(request);
                    throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Sign in to continue");
                }
                request.setAttribute(CURRENT_USER, user);

                boolean customerBooking = within(path, "/api/bookings") && (read
                        || (method.equals("POST") && (path.equals("/api/bookings/reserve") || path.endsWith("/cancel"))));
                if (!customerBooking && !path.equals("/api/session")) {
                    SessionAccess.requireAdmin(user);
                }
                return true;
            }
        }).addPathPatterns("/api/**");
    }

    private boolean within(String path, String prefix) {
        return path.equals(prefix) || path.startsWith(prefix + "/");
    }
}
