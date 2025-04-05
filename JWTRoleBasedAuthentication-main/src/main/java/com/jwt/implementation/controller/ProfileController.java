package com.jwt.implementation.controller;

import com.jwt.implementation.model.User;
import com.jwt.implementation.repository.UserRepository;
import com.jwt.implementation.config.JwtGeneratorValidator;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/profile/users")
@CrossOrigin(origins = "http://localhost:4200") // Allow Angular to access this API
public class ProfileController {

    @Autowired
    private UserRepository userRepo; // JPA Repository

    @Autowired
    private JwtGeneratorValidator jwtGeneratorValidator; // JWT Utility

    @GetMapping("/{username}")
    public ResponseEntity<?> getUserByUsername(@PathVariable String username, @RequestHeader("Authorization") String token) {
        try {
            // Extract token from Bearer
            if (token == null || !token.startsWith("Bearer ")) {
                return ResponseEntity.status(401).body("Missing or invalid token");
            }
            token = token.substring(7); // Remove "Bearer " prefix

            // Extract authenticated username from JWT
            String authenticatedUsername = jwtGeneratorValidator.extractUsername(token);

            // Ensure the requested user matches the token user
            if (!authenticatedUsername.equals(username)) {
                return ResponseEntity.status(403).body("Access denied: Unauthorized user");
            }

            // Fetch user details from the database
            User user = userRepo.findByUserName(username)
                    .orElseThrow(() -> new RuntimeException("User not found"));

            // Construct response
            Map<String, Object> response = new HashMap<>();
            response.put("role", user.getRole());
            response.put("username", user.getUserName());
            response.put("email", user.getEmail());
            response.put("gender", user.getGender());
            response.put("uniqueid", user.getUniqueid());

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(401).body("Invalid token or authentication failed");
        }
    }

    @PutMapping("/{username}/change-password")
    public ResponseEntity<String> changePassword(@PathVariable String username, @RequestBody Map<String, String> passwordRequest, @RequestHeader("Authorization") String token) {
        try {

            if (token == null || !token.startsWith("Bearer ")) {
                return ResponseEntity.status(401).body("Missing or invalid token");
            }
            token = token.substring(7); // Remove "Bearer " prefix

            // Extract authenticated username from JWT
            String authenticatedUsername = jwtGeneratorValidator.extractUsername(token);

            // Ensure the requested user matches the token user
            if (!authenticatedUsername.equals(username)) {
                return ResponseEntity.status(403).body("Access denied: Unauthorized user");
            }


            User user = userRepo.findByUserName(username)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
            String newPassword = passwordEncoder.encode(passwordRequest.get("newPassword"));


            // Update password
            user.setPassword(newPassword);
            userRepo.save(user);

            return ResponseEntity.ok( "Password updated successfully");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error updating password");
        }
    }


}
