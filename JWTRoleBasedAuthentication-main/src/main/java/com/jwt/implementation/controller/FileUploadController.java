package com.jwt.implementation.controller;

import com.jwt.implementation.config.JwtGeneratorValidator;
import com.jwt.implementation.service.FileUploadService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/files")
public class FileUploadController {

    @Autowired
    private FileUploadService fileUploadService;

    @Autowired
    private JwtGeneratorValidator jwtGeneratorValidator;

    @PostMapping("/upload")
    public ResponseEntity<String> uploadFile(@RequestParam("file") MultipartFile file,@RequestHeader("Authorization") String token) {
        if (token == null || !token.startsWith("Bearer ")) {
            return ResponseEntity.status(401).body("Missing or invalid token");
        }
        token = token.substring(7); // Remove "Bearer " prefix

        // Extract authenticated username from JWT
        String authenticatedUsername = jwtGeneratorValidator.extractUsername(token);

        String response = fileUploadService.saveFile(file);
        return ResponseEntity.ok(response);
    }
}
