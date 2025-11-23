package com.makemytrip.makemytrip.controllers;
import com.makemytrip.makemytrip.models.Users;
import com.makemytrip.makemytrip.models.Flight;
import com.makemytrip.makemytrip.models.Hotel;
import com.makemytrip.makemytrip.repositories.UserRepository;
import com.makemytrip.makemytrip.repositories.FlightRepository;
import com.makemytrip.makemytrip.repositories.HotelRepository;
import java.util.Collections;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@CrossOrigin(origins = "*")
public class RootController {
    @Autowired(required = false)
    private HotelRepository hotelRepository;

    @Autowired(required = false)
    private FlightRepository flightRepository;
    @GetMapping("/")
    public String home() {
        return "✅ It's running on port 8080!";
    }

    @GetMapping("/hotel")
    public ResponseEntity<List<Hotel>> getallhotel(){
        if(hotelRepository == null){
            return ResponseEntity.ok(Collections.emptyList());
        }
        try {
            List<Hotel> hotels=hotelRepository.findAll();
            return ResponseEntity.ok(hotels);
        } catch (Exception ex) {
            return ResponseEntity.ok(Collections.emptyList());
        }
    }

    @GetMapping("/flight")
    public ResponseEntity<List<Flight>> getallflights(){
        if(flightRepository == null){
            return ResponseEntity.ok(Collections.emptyList());
        }
        try {
            List<Flight> flights=flightRepository.findAll();
            return ResponseEntity.ok(flights);
        } catch (Exception ex) {
            return ResponseEntity.ok(Collections.emptyList());
        }
    }

}