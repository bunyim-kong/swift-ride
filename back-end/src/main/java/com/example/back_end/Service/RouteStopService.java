package com.example.back_end.Service;

import com.example.back_end.model.RouteStop;
import java.util.List;

public interface RouteStopService {
    List<RouteStop> getRouteStop();
    RouteStop getRouteStopById(Long id);
    RouteStop createRouteStop(RouteStop routeStop);
    RouteStop updateRouteStop(Long id, RouteStop routeStop);
    void deleteRouteStop(Long id);
}
