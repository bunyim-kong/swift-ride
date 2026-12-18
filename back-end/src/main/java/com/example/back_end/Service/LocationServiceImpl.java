package com.example.back_end.Service;

import com.example.back_end.Repository.LocationRepository;
import com.example.back_end.model.Location;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class LocationServiceImpl implements LocationService {
    private final LocationRepository locationRepository;

    @Override
    public List<Location> getLocation() {
        return locationRepository.findAll();
    }

    @Override
    public Location getLocationById(Long id) {
        return findLocation(id);
    }

    @Override
    public Location createLocation(Location input) {
        return locationRepository.save(copyFields(new Location(), input));
    }

    @Override
    public Location updateLocation(Long id, Location input) {
        Location location = findLocation(id);
        return locationRepository.save(copyFields(location, input));
    }

    @Override
    public void deleteLocation(Long id) {
        Location location = findLocation(id);
        locationRepository.delete(location);
    }

    private Location findLocation(Long id) {
        return EntityLookup.find(locationRepository, id, "Location");
    }

    private Location copyFields(Location location, Location input) {
        location.setName(input.getName());
        location.setProvince(input.getProvince());
        return location;
    }

}
