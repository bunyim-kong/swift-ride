package com.example.back_end.Service;

import com.example.back_end.Repository.RouteRepository;
import com.example.back_end.Repository.LocationRepository;
import com.example.back_end.model.Route;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class RouteServiceImpl implements RouteService {
    private final RouteRepository routeRepository;
    private final LocationRepository locationRepository;

    @Override
    public List<Route> getRoute() {
        return routeRepository.findAll();
    }

    @Override
    public Route getRouteById(Long id) {
        return findRoute(id);
    }

    @Override
    public Route createRoute(Route input) {
        return routeRepository.save(copyFields(new Route(), input));
    }

    @Override
    public Route updateRoute(Long id, Route input) {
        Route route = findRoute(id);
        return routeRepository.save(copyFields(route, input));
    }

    @Override
    public void deleteRoute(Long id) {
        Route route = findRoute(id);
        routeRepository.delete(route);
    }

    private Route findRoute(Long id) {
        return EntityLookup.find(routeRepository, id, "Route");
    }

    private Route copyFields(Route route, Route input) {
        route.setName(input.getName());
        route.setLocation(input.getLocation() == null
                ? null : EntityLookup.find(locationRepository, input.getLocation().getId(), "Location"));
        route.setDistance(input.getDistance());
        route.setDestination(input.getDestination());
        return route;
    }

}
