package com.example.back_end.Service;

import com.example.back_end.Repository.BusRepository;
import com.example.back_end.model.Bus;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class BusServiceImpl implements BusService {
    private final BusRepository busRepository;

    @Override
    public List<Bus> getAllBuses() {
        return busRepository.findAll();
    }

    @Override
    public Bus getBusById(Long id) {
        return busRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Bus not found"));
    }

    @Override
    @Transactional
    public Bus createBus(Bus bus) {
        bus.setId(null);
        return busRepository.save(bus);
    }

    @Override
    @Transactional
    public Bus updateBus(Long id, Bus bus) {
        Bus existingBus = getBusById(id);
        existingBus.setCarNumber(bus.getCarNumber());
        existingBus.setCapacity(bus.getCapacity());
        return busRepository.save(existingBus);
    }

    @Override
    @Transactional
    public void deleteBus(Long id) {
        Bus bus = getBusById(id);
        busRepository.delete(bus);
    }
}
