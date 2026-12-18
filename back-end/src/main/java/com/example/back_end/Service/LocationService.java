package com.example.back_end.Service;

import com.example.back_end.model.Location;
import java.util.List;

public interface LocationService {

    List<Location>getAllLocations();

    Location getLocationById(Long id);
    
    Location createLocation(Location location);

    Location updateLocation(Long id, Location location);

    void deleteLocation(Long id);
    
}
