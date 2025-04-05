package com.jwt.implementation.controller;

import com.jwt.implementation.config.JwtGeneratorValidator;
import com.jwt.implementation.model.Assignment;
import com.jwt.implementation.service.AssignmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/assignments")
public class AssignmentController {

    @Autowired
    private AssignmentService assignmentService;
    @Autowired
    private JwtGeneratorValidator jwtGeneratorValidator;

    // ✅ Upload Assignment (Student submits an assignment)
    @PostMapping("/submit")
    public ResponseEntity<String> uploadAssignment(
            @RequestParam("username") String username,
            @RequestParam("uniqueId") String uniqueId,
            @RequestParam("className") String className,
            @RequestParam("title") String title,
            @RequestParam("description") String description,
            @RequestParam("file") MultipartFile file,@RequestHeader("Authorization") String token) {
        if (token == null || !token.startsWith("Bearer ")) {
            return ResponseEntity.status(401).body("Missing or invalid token");
        }
        token = token.substring(7); // Remove "Bearer " prefix

        // Extract authenticated username from JWT
        String authenticatedUsername = jwtGeneratorValidator.extractUsername(token);

        String response = assignmentService.saveAssignment(username, uniqueId, className, title, description, file);
        return ResponseEntity.ok(response);
    }

    // ✅ Retrieve Assignments for a Specific Class
    @GetMapping("/class/{className}")
    public ResponseEntity<List<Assignment>> getAssignmentsByClass(@PathVariable String className,@RequestHeader("Authorization") String token) {

        if (token == null || !token.startsWith("Bearer ")) {
        }
        token = token.substring(7); // Remove "Bearer " prefix

        // Extract authenticated username from JWT
        String authenticatedUsername = jwtGeneratorValidator.extractUsername(token);

        List<Assignment> assignments = assignmentService.getAssignmentsByClass(className);
        return ResponseEntity.ok(assignments);
    }

    // ✅ Download Assignment (Teacher downloads student's submission)
    @GetMapping("/download/{id}")
    public ResponseEntity<ByteArrayResource> downloadFile(@PathVariable Long id,@RequestHeader("Authorization") String token) {

        if (token == null || !token.startsWith("Bearer ")) {
        }
        token = token.substring(7); // Remove "Bearer " prefix

        // Extract authenticated username from JWT
        String authenticatedUsername = jwtGeneratorValidator.extractUsername(token);


        Assignment assignment = assignmentService.getAssignmentById(id);

        ByteArrayResource resource = new ByteArrayResource(assignment.getFileData());

        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_OCTET_STREAM)
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + assignment.getFileName() + "\"")
                .body(resource);
    }

    // ✅ Delete Assignment
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteAssignment(@PathVariable Long id) {
        assignmentService.deleteAssignment(id);
        return ResponseEntity.ok("Assignment deleted successfully.");
    }
}
