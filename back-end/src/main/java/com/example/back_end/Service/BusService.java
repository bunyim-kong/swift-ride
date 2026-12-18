package com.example.back_end.Service;

import com.example.back_end.model.Bus;
import java.util.List;

public interface BusService {

    List<Bus> getAllBuses();

    Bus getBusById(Long id);

    Bus createBus(Bus bus);

    Bus updateBus(Long id, Bus bus);

    void deleteBus(Long id);
}


