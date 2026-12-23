
package com.elderlyassist.backend.service;

import com.elderlyassist.backend.dto.AuthResponse;
import com.elderlyassist.backend.dto.LoginRequest;
import com.elderlyassist.backend.dto.RegisterRequest;
import com.elderlyassist.backend.entity.Role;
import com.elderlyassist.backend.entity.User;
import com.elderlyassist.backend.repository.UserRepository;
import com.elderlyassist.backend.security.JwtService;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {

        if (request.role() == Role.ADMIN) {
            throw new IllegalArgumentException(
                "Admin registration is not allowed"
            );
        }

        if (userRepository.existsByEmail(request.email())) {
            throw new IllegalArgumentException(
                "Email is already registered"
            );
        }

        User user = new User();
        user.setFullName(request.fullName());
        user.setEmail(request.email());
        user.setPassword(
            passwordEncoder.encode(request.password())
        );
        user.setRole(request.role());

        User savedUser = userRepository.save(user);

        String token = jwtService.generateToken(savedUser);

        return new AuthResponse(
            "Registration successful",
            token,
            savedUser.getEmail(),
            savedUser.getFullName(),
            savedUser.getRole().name()
        );
    }

    public AuthResponse login(LoginRequest request) {

        User user = userRepository.findByEmail(request.email())
            .orElseThrow(() -> new IllegalArgumentException(
                "Invalid email or password"
            ));

        if (!user.isEnabled() ||
            !passwordEncoder.matches(
                request.password(), user.getPassword())) {

            throw new IllegalArgumentException(
                "Invalid email or password"
            );
        }

        String token = jwtService.generateToken(user);

        return new AuthResponse(
            "Login successful",
            token,
            user.getEmail(),
            user.getFullName(),
            user.getRole().name()
        );
    }
}
