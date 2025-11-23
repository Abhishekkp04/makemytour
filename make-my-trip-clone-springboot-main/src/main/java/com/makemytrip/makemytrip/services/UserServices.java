package com.makemytrip.makemytrip.services;
import com.makemytrip.makemytrip.models.Users;
import com.makemytrip.makemytrip.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import jakarta.annotation.PostConstruct;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class UserServices{
    @Autowired(required = false)
    private UserRepository userRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;

    // in-memory fallback when Mongo is unavailable
    private final Map<String, Users> fallbackStore = new ConcurrentHashMap<>();
    private volatile boolean mongoAvailable = true;

    @PostConstruct
    public void checkMongo() {
        try {
            // if repo not present, mark mongo as unavailable
            if (userRepository == null) {
                mongoAvailable = false;
                return;
            }
            // a light call to check connectivity
            userRepository.count();
            mongoAvailable = true;
        } catch (Exception ex) {
            mongoAvailable = false;
        }
    }

    public Users login(String email ,String password){
        if (mongoAvailable) {
            try {
                Users user = userRepository.findByEmail(email);
                if(user != null && passwordEncoder.matches(password,user.getPassword())){
                    return  user;
                }
                return null;
            } catch (Exception ex) {
                mongoAvailable = false;
            }
        }
        // fallback
        for (Users u : fallbackStore.values()) {
            if (u.getEmail()!=null && u.getEmail().equals(email) && passwordEncoder.matches(password,u.getPassword())) return u;
        }
        return null;
    }

    public Users signup(Users user){
        if (mongoAvailable) {
            try {
                if(userRepository.findByEmail(user.getEmail())!= null){
                    throw new RuntimeException("Email is already registered");
                }
                user.setPassword(passwordEncoder.encode((user.getPassword())));
                if (user.getRole()== null){
                    user.setRole("USER");
                }
                return userRepository.save(user);
            } catch (Exception ex) {
                mongoAvailable = false;
            }
        }
        // fallback store
        for (Users u : fallbackStore.values()) {
            if (u.getEmail()!=null && u.getEmail().equals(user.getEmail())) {
                throw new RuntimeException("Email is already registered");
            }
        }
        user.setPassword(passwordEncoder.encode((user.getPassword())));
        if (user.getRole()== null){
            user.setRole("USER");
        }
        String id = UUID.randomUUID().toString();
        user.setId(id);
        fallbackStore.put(id,user);
        return user;

    }
    public Users getUserByEmail(String email){
        if (mongoAvailable) {
            try {
                return userRepository.findByEmail(email);
            } catch (Exception ex) { mongoAvailable = false; }
        }
        for (Users u: fallbackStore.values()) if (u.getEmail()!=null && u.getEmail().equals(email)) return u;
        return null;
    }

    public Users editprofile(String id,Users updatedUser){
        if (mongoAvailable) {
            try {
                Users user=userRepository.findById(id).orElse(null);
                if(user != null){
                    user.setFirstName(updatedUser.getFirstName());
                    user.setLastName(updatedUser.getLastName());
                    user.setPhoneNumber(updatedUser.getPhoneNumber());
                    return userRepository.save(user);
                }
            } catch (Exception ex) { mongoAvailable = false; }
        }
        Users user = fallbackStore.get(id);
        if (user != null) {
            user.setFirstName(updatedUser.getFirstName());
            user.setLastName(updatedUser.getLastName());
            user.setPhoneNumber(updatedUser.getPhoneNumber());
            fallbackStore.put(id,user);
            return user;
        }
        return null;
    }


}