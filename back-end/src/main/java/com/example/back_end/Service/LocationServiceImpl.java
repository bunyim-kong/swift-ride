package com.example.back_end.Service;

import com.example.back_end.Repository.LocationRepository;
import com.example.back_end.model.Location;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional (readOnly = true)
public class LocationServiceImpl implements LocationService {

    private final LocationRepository locationRepository;

    @Override
    public List<Location>getAllLocations(){
        return locationRepository.findAll();
    }

    @Override
    public Location getLocationById(Long id){
        return locationRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.FOUND, "Location not found"));
    }

    @Override
    @Transactional
    public Location createLocation(Location location) {
        if (locationRepository.existsByName(location.getName())) {
            throw new ResponseStatusException(
                HttpStatus.CONFLICT, "Location name already exists"
            );
        }
        location.setId(null);
        return locationRepository.save(location);
    }

    @Override
    @Transactional
    public Location updateLocation (Long id, Location location) {
        Location existingLocation = getLocationById(id);
        if (locationRepository.existsByNameAndIdNot(location.getName(), id)) {
            throw new ResponseStatusException(
                HttpStatus.CONFLICT, "Location name already exists"
            );
        }
        existingLocation.setName(location.getName());
        existingLocation.setProvince(location.getProvince());
        return locationRepository.save(existingLocation);
    }

    @Override
    @Transactional
    public void deleteLocation(Long id) {
        Location location = getLocationById(id);
        locationRepository.delete(location);
    }
}
