package com.example.back_end.Service;

import com.example.back_end.Repository.RouteStopRepository;
import com.example.back_end.Repository.RouteRepository;
import com.example.back_end.model.RouteStop;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class RouteStopServiceImpl implements RouteStopService {
    private final RouteStopRepository routeStopRepository;
    private final RouteRepository routeRepository;

    @Override
    public List<RouteStop> getRouteStop() {
        return routeStopRepository.findAll();
    }

    @Override
    public RouteStop getRouteStopById(Long id) {
        return findRouteStop(id);
    }

    @Override
    public RouteStop createRouteStop(RouteStop input) {
        return routeStopRepository.save(copyFields(new RouteStop(), input));
    }

    @Override
    public RouteStop updateRouteStop(Long id, RouteStop input) {
        RouteStop routeStop = findRouteStop(id);
        return routeStopRepository.save(copyFields(routeStop, input));
    }

    @Override
    public void deleteRouteStop(Long id) {
        RouteStop routeStop = findRouteStop(id);
        routeStopRepository.delete(routeStop);
    }

    private RouteStop findRouteStop(Long id) {
        return EntityLookup.find(routeStopRepository, id, "RouteStop");
    }

    private RouteStop copyFields(RouteStop routeStop, RouteStop input) {
        routeStop.setRoute(EntityLookup.find(routeRepository, input.getRoute() == null ? null : input.getRoute().getId(), "Route"));
        routeStop.setName(input.getName());
        routeStop.setStopOrder(input.getStopOrder());
        return routeStop;
    }

}
