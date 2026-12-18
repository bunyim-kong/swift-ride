package com.example.back_end.Service;

import com.example.back_end.Repository.LocationRepository;
import com.example.back_end.Repository.RouteRepository;
import com.example.back_end.model.Location;
import com.example.back_end.model.Route;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class RouteServiceImpl implements RouteService {

    private final RouteRepository routeRepository;
    private final LocationRepository locationRepository;

    @Override
    public List<Route> getAllRoutes() {
        return routeRepository.findAll();
    }

    @Override
    public Route getRouteById(Long id) {
        return routeRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Route not found"));
    }

    @Override
    @Transactional
    public Route createRoute(Route route) {
        route.setId(null);
        route.setLocation(findLocation(route.getLocation()));
        return routeRepository.save(route);
    }

    @Override
    @Transactional
    public Route updateRoute(Long id, Route route) {
        Route existingRoute = getRouteById(id);
        existingRoute.setName(route.getName());
        existingRoute.setDistance(route.getDistance());
        existingRoute.setDestination(route.getDestination());
        existingRoute.setLocation(findLocation(route.getLocation()));
        return routeRepository.save(existingRoute);
    }

    @Override
    @Transactional
    public void deleteRoute(Long id) {
        Route route = getRouteById(id);
        routeRepository.delete(route);
    }

    private Location findLocation(Location location) {
        if (location == null || location.getId() == null) {
            return null;
        }
        return locationRepository.findById(location.getId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Location not found"));
    }
}