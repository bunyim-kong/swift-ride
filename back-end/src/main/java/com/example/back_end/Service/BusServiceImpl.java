package com.example.back_end.Service;

import com.example.back_end.Repository.BusRepository;
import com.example.back_end.model.Bus;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class BusServiceImpl implements BusService {
    private final BusRepository busRepository;

    @Override
    public List<Bus> getBus() {
        return busRepository.findAll();
    }

    @Override
    public Bus getBusById(Long id) {
        return findBus(id);
    }

    @Override
    public Bus createBus(Bus input) {
        return busRepository.save(copyFields(new Bus(), input));
    }

    @Override
    public Bus updateBus(Long id, Bus input) {
        Bus bus = findBus(id);
        return busRepository.save(copyFields(bus, input));
    }

    @Override
    public void deleteBus(Long id) {
        Bus bus = findBus(id);
        busRepository.delete(bus);
    }

    private Bus findBus(Long id) {
        return EntityLookup.find(busRepository, id, "Bus");
    }

    private Bus copyFields(Bus bus, Bus input) {
        bus.setCarNumber(input.getCarNumber());
        bus.setCapacity(input.getCapacity());
        bus.setStatus(input.getStatus());
        return bus;
    }

}
