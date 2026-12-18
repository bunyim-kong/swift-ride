package com.example.back_end.Controller;

import com.example.back_end.Service.RouteStopService;
import com.example.back_end.model.RouteStop;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@RestController
@RequestMapping("/api/route-stops")
@RequiredArgsConstructor
public class RouteStopController {
    private final RouteStopService routeStopService;

    @GetMapping
    public List<RouteStop> getRouteStop() {
        return routeStopService.getRouteStop();
    }

    @GetMapping("/{id}")
    public RouteStop getRouteStopById(@PathVariable Long id) {
        return routeStopService.getRouteStopById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public RouteStop createRouteStop(@Valid @RequestBody RouteStop routeStop) {
        return routeStopService.createRouteStop(routeStop);
    }

    @PutMapping("/{id}")
    public RouteStop updateRouteStop(@PathVariable Long id, @Valid @RequestBody RouteStop routeStop) {
        return routeStopService.updateRouteStop(id, routeStop);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteRouteStop(@PathVariable Long id) {
        routeStopService.deleteRouteStop(id);
    }

}
