package com.jwt.implementation.controller;

import com.jwt.implementation.config.JwtGeneratorValidator;
import com.jwt.implementation.model.Announcement;
import com.jwt.implementation.service.AnnouncementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/announcements")
public class AnnouncementController {
    @Autowired
    private AnnouncementService announcementService;
    @Autowired
    private JwtGeneratorValidator jwtGeneratorValidator;

    @PostMapping("/post")
    public ResponseEntity<String> postAnnouncement(@RequestBody Announcement announcement,@RequestHeader("Authorization") String token) {
        if (token == null || !token.startsWith("Bearer ")) {
            return ResponseEntity.status(401).body("Missing or invalid token");
        }
        token = token.substring(7); // Remove "Bearer " prefix

        // Extract authenticated username from JWT
        String authenticatedUsername = jwtGeneratorValidator.extractUsername(token);
        announcementService.saveAnnouncement(announcement);
        return ResponseEntity.ok("Announcement posted successfully");
    }

    @GetMapping
    public List<Announcement> getAnnouncements(
            @RequestParam String username,
            @RequestParam String uniqueId,
            @RequestParam String className,@RequestHeader("Authorization") String token) {
        if (token == null || !token.startsWith("Bearer ")) {
            return null;
        }
        token = token.substring(7); // Remove "Bearer " prefix

        // Extract authenticated username from JWT
        String authenticatedUsername = jwtGeneratorValidator.extractUsername(token);
        return announcementService.getAnnouncements(username, uniqueId, className);
    }
}
