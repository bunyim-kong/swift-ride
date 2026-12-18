package com.example.back_end;

import com.example.back_end.Repository.UserRepository;
import com.example.back_end.model.User;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.List;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpSession;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;
import tools.jackson.databind.ObjectMapper;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class ReservationApiTests {
    @Autowired private MockMvc mvc;
    @Autowired private ObjectMapper json;
    @Autowired private UserRepository userRepository;

    @Test
    void staffCreateTripAndTravellersCanReserveAndCancelSeats() throws Exception {
        MockHttpSession staff = createStaffSession();
        long locationId = id(create("/api/locations", staff, """
                {"name":"Phnom Penh","province":"Phnom Penh"}
                """));
        long routeId = id(create("/api/routes", staff, """
                {"name":"Phnom Penh to Siem Reap","destination":"Siem Reap","location":{"id":%d}}
                """.formatted(locationId)));
        create("/api/route-stops", staff, """
                {"name":"Kampong Thom","stopOrder":1,"route":{"id":%d}}
                """.formatted(routeId));
        long busId = id(create("/api/buses", staff, """
                {"carNumber":100,"capacity":2,"status":"ACTIVE"}
                """));
        long seatId = id(create("/api/seats", staff, """
                {"bus":{"id":%d},"seatRow":1,"seatColumn":1,"seatNumber":"A1"}
                """.formatted(busId)));
        LocalDateTime departure = LocalDateTime.now(ZoneId.of("Asia/Phnom_Penh")).plusDays(2).withNano(0);
        long tripId = id(create("/api/trips", staff, """
                {"bus":{"id":%d},"route":{"id":%d},"title":"SwiftRide 100","tripType":"TRANSPORT",
                 "departureAt":"%s","arriveAt":"%s","price":15}
                """.formatted(busId, routeId, departure, departure.plusHours(5))));

        mvc.perform(get("/api/trips/search").param("from", "phnom penh").param("to", "Siem Reap")
                        .param("date", departure.toLocalDate().toString()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(tripId))
                .andExpect(jsonPath("$[0].route.stops[0].name").value("Kampong Thom"));
        mvc.perform(get("/api/trips/{id}/seats", tripId))
                .andExpect(status().isOk()).andExpect(jsonPath("$[0].available").value(true));

        MockHttpSession traveller = register("traveller", "123456781");
        MockHttpSession other = register("other", "123456782");
        String reservation = """
                {"tripId":%d,"seatIds":[%d],"passengerName":"Lead Traveller"}
                """.formatted(tripId, seatId);
        long bookingId = id(create("/api/bookings/reserve", traveller, reservation)
                .andExpect(jsonPath("$.totalAmount").value(15))
                .andExpect(jsonPath("$.passengers[0].seat.seatNumber").value("A1"))
                .andExpect(jsonPath("$.payments[0].status").value("PENDING"))
                .andExpect(jsonPath("$.user.password").doesNotExist())
                .andExpect(jsonPath("$.user.passwordHassh").doesNotExist()));

        mvc.perform(post("/api/bookings/reserve").session(other).header("X-SwiftRide-Request", 1)
                        .contentType(MediaType.APPLICATION_JSON).content(reservation))
                .andExpect(status().isConflict());
        mvc.perform(get("/api/bookings/{id}", bookingId).session(other)).andExpect(status().isNotFound());
        mvc.perform(get("/api/bookings").session(other)).andExpect(status().isOk()).andExpect(jsonPath("$.length()").value(0));
        mvc.perform(get("/api/trips/{id}/seats", tripId))
                .andExpect(status().isOk()).andExpect(jsonPath("$[0].available").value(false));

        long replacementBus = id(create("/api/buses", staff, """
                {"carNumber":101,"capacity":4,"status":"ACTIVE"}
                """));
        mvc.perform(put("/api/trips/{id}", tripId).session(staff).header("X-SwiftRide-Request", 1)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"bus":{"id":%d},"route":{"id":%d},"departureAt":"%s","arriveAt":"%s","price":15}
                                """.formatted(replacementBus, routeId, departure, departure.plusHours(5))))
                .andExpect(status().isConflict());
        mvc.perform(put("/api/buses/{id}", replacementBus).session(staff).header("X-SwiftRide-Request", 1)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"carNumber":101,"capacity":6,"status":"MAINTENANCE"}
                                """))
                .andExpect(status().isOk()).andExpect(jsonPath("$.capacity").value(6));
        mvc.perform(delete("/api/buses/{id}", replacementBus).session(staff).header("X-SwiftRide-Request", 1))
                .andExpect(status().isNoContent());
        mvc.perform(get("/api/buses/{id}", replacementBus)).andExpect(status().isNotFound());

        mvc.perform(post("/api/bookings/{id}/cancel", bookingId).session(traveller).header("X-SwiftRide-Request", 1))
                .andExpect(status().isOk()).andExpect(jsonPath("$.status").value("CANCEL"));
        mvc.perform(get("/api/trips/{id}/seats", tripId))
                .andExpect(status().isOk()).andExpect(jsonPath("$[0].available").value(true));
        try (var executor = Executors.newFixedThreadPool(2)) {
            var ready = new CountDownLatch(2);
            var start = new CountDownLatch(1);
            var first = executor.submit(() -> reserveAtSameTime(traveller, reservation, ready, start));
            var second = executor.submit(() -> reserveAtSameTime(other, reservation, ready, start));
            assertThat(ready.await(5, TimeUnit.SECONDS)).isTrue();
            start.countDown();
            assertThat(List.of(first.get(15, TimeUnit.SECONDS), second.get(15, TimeUnit.SECONDS)))
                    .containsExactlyInAnyOrder(201, 409);
        }
    }

    @Test
    void publicRegistrationCannotGrantStaffAccess() throws Exception {
        MockHttpSession traveller = register("restricted", "123456783");

        mvc.perform(get("/api/bookings")).andExpect(status().isUnauthorized());
        mvc.perform(get("/api/users").session(traveller)).andExpect(status().isForbidden());
        mvc.perform(post("/api/buses").session(traveller).header("X-SwiftRide-Request", 1)
                        .contentType(MediaType.APPLICATION_JSON).content("{}"))
                .andExpect(status().isForbidden());
        mvc.perform(delete("/api/session").session(traveller)).andExpect(status().isForbidden());
        mvc.perform(delete("/api/session").session(traveller).header("X-SwiftRide-Request", 1))
                .andExpect(status().isNoContent());
    }

    private int reserveAtSameTime(MockHttpSession traveller, String reservation, CountDownLatch ready,
                                  CountDownLatch start) throws Exception {
        ready.countDown();
        if (!start.await(5, TimeUnit.SECONDS)) {
            throw new IllegalStateException("Both booking requests did not start");
        }
        return mvc.perform(post("/api/bookings/reserve").session(traveller).header("X-SwiftRide-Request", 1)
                        .contentType(MediaType.APPLICATION_JSON).content(reservation))
                .andReturn().getResponse().getStatus();
    }

    private MockHttpSession createStaffSession() throws Exception {
        User staff = new User();
        staff.setName("Staff Tester");
        staff.setEmail("staff@example.com");
        staff.setPhoneNumber("123456784");
        staff.setRole(User.Role.ADMIN);
        staff.setPasswordHassh(new BCryptPasswordEncoder().encode("test-password"));
        userRepository.save(staff);

        return (MockHttpSession) mvc.perform(post("/api/session").header("X-SwiftRide-Request", 1)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"email":"staff@example.com","password":"test-password"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.role").value("ADMIN"))
                .andReturn().getRequest().getSession(false);
    }

    private MockHttpSession register(String name, String phoneNumber) throws Exception {
        return (MockHttpSession) mvc.perform(post("/api/users").header("X-SwiftRide-Request", 1)
                        .contentType(MediaType.APPLICATION_JSON).content("""
                              {"name":"%s","email":"%s@example.com","phoneNumber":"%s",
                               "password":"test-password","role":"ADMIN"}
                              """.formatted(name, name, phoneNumber)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.role").value("USER"))
                .andReturn().getRequest().getSession(false);
    }

    private ResultActions create(String uri, MockHttpSession session, String body) throws Exception {
        return mvc.perform(post(uri).session(session).header("X-SwiftRide-Request", 1)
                        .contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isCreated());
    }

    private long id(ResultActions result) throws Exception {
        return json.readTree(result.andReturn().getResponse().getContentAsString()).get("id").longValue();
    }
}
