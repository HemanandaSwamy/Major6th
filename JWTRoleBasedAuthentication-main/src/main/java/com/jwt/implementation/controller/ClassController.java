package com.jwt.implementation.controller;

import com.jwt.implementation.config.JwtGeneratorValidator;
import com.jwt.implementation.model.Class;
import com.jwt.implementation.repository.ClassRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.SecureRandom;
import java.util.*;

@RestController
@RequestMapping("/classes")
@CrossOrigin(origins = "http://localhost:4200")
public class ClassController {

    @Autowired
    private JwtGeneratorValidator jwtGeneratorValidator;
    @Autowired
    private ClassRepository classRepository;

    @PostMapping("/createClass")
    public ResponseEntity<?> createClass(@RequestBody Class classData, @RequestHeader("Authorization") String token) {
        if (token == null || !token.startsWith("Bearer ")) {
            return ResponseEntity.status(401).body("Missing or invalid token");
        }
        token = token.substring(7); // Remove "Bearer " prefix

        // Extract authenticated username from JWT
        String authenticatedUsername = jwtGeneratorValidator.extractUsername(token);

        // Ensure the requested user matches the token user
        if (!authenticatedUsername.equals(classData.getCreatedBy())) {
            return ResponseEntity.status(403).body("Access denied: Unauthorized user");
        }


        if (classData.getClassName() == null || classData.getClassName().trim().isEmpty()) {
            return ResponseEntity.badRequest().body("Class name cannot be empty");
        }

        if(Objects.equals(classData.getRole(), "TEACHER")){
            Class newClass = new Class();
            newClass.setClassName(classData.getClassName());
            newClass.setUniqueKey(classData.getUniqueKey());
            newClass.setCreatedBy(classData.getCreatedBy());
            newClass.setUniqueid(classData.getUniqueid());
            newClass.setRole(classData.getRole());

            classRepository.save(newClass);

            return ResponseEntity.ok("Class created successfully");
        }
        else
        {
            Class joinClass = new Class();
            joinClass.setUniqueKey(classData.getClassName());
            joinClass.setCreatedBy(classData.getCreatedBy());
            joinClass.setRole(classData.getRole());
            joinClass.setUniqueid(classData.getUniqueid());
            joinClass.setClassName(classRepository.getClassNameByUniqueKey(classData.getClassName()));

            classRepository.save(joinClass);
            return ResponseEntity.ok("Class joined successfully");
        }

    }

    @GetMapping("/byCreator/{username}/{uniqueId}")
    public ResponseEntity<?> getClassesByCreator(
            @PathVariable String username,@PathVariable String role,
            @PathVariable String uniqueId,@RequestHeader("Authorization") String token) {
        try {
            if (token == null || !token.startsWith("Bearer ")) {
                return ResponseEntity.status(401).body("Missing or invalid token");
            }
            token = token.substring(7); // Remove "Bearer " prefix

            // Extract authenticated username from JWT
            String authenticatedUsername = jwtGeneratorValidator.extractUsername(token);

            if (role=="TEACHER")
            {
            List<Class> classes = classRepository.findClassesByCreator(username, uniqueId);


            if (classes.isEmpty()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body("No classes found for this creator.");
            }

            return ResponseEntity.ok(classes);
            }
            else
            {
                List<Class> classes = classRepository.findClassesByCreator(username, uniqueId);

                if (classes.isEmpty()) {
                    return ResponseEntity.status(HttpStatus.NOT_FOUND).body("No classes found for this creator.");
                }

                return ResponseEntity.ok(classes);
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error fetching classes.");
        }
    }

}
