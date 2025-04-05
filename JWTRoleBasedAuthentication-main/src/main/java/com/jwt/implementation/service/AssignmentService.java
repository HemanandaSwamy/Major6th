package com.jwt.implementation.service;

import com.jwt.implementation.model.Assignment;
import com.jwt.implementation.repository.AssignmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.util.List;
import java.util.Optional;

@Service
public class AssignmentService {

    @Autowired
    private AssignmentRepository assignmentRepository;

    // ✅ Save an assignment submission
    public String saveAssignment(String username, String uniqueId, String className, String title, String description, MultipartFile file) {
        try {
            Assignment assignment = new Assignment();
            assignment.setUsername(username);
            assignment.setUniqueId(uniqueId);
            assignment.setClassName(className);
            assignment.setTitle(title);
            assignment.setDescription(description);
            assignment.setFileName(file.getOriginalFilename());
            assignment.setFileType(file.getContentType());
            assignment.setFileData(file.getBytes()); // Convert file to byte array

            assignmentRepository.save(assignment);
            return "Assignment uploaded successfully!";
        } catch (IOException e) {
            throw new RuntimeException("Error saving file: " + e.getMessage());
        }
    }

    // ✅ Retrieve all assignments for a specific class
    public List<Assignment> getAssignmentsByClass(String className) {
        return assignmentRepository.findByClassName(className);
    }

    // ✅ Retrieve an assignment by ID
    public Assignment getAssignmentById(Long id) {
        return assignmentRepository.findById(id).orElseThrow(() -> new RuntimeException("Assignment not found!"));
    }

    // ✅ Delete an assignment
    public void deleteAssignment(Long id) {
        if (assignmentRepository.existsById(id)) {
            assignmentRepository.deleteById(id);
        } else {
            throw new RuntimeException("Assignment not found!");
        }
    }
}
