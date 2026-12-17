package com.aemiss.config;

import com.aemiss.entity.Role;
import com.aemiss.entity.User;
import com.aemiss.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/** Seeds a default administrator account on first startup (dev convenience). */
@Component
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (userRepository.count() == 0) {
            User admin = new User();
            admin.setFirstName("AEMISS");
            admin.setLastName("Admin");
            admin.setEmail("admin@aemiss.mg");
            admin.setPassword(passwordEncoder.encode("Admin@2026"));
            admin.setRole(Role.ADMIN);
            admin.setEnabled(true);
            userRepository.save(admin);
            System.out.println(">>> Default admin created: admin@aemiss.mg / Admin@2026 (CHANGE IN PRODUCTION)");
        }
    }
}
