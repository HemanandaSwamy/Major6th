package com.jwt.implementation.service;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.File;
import java.io.IOException;
import java.nio.file.*;

@Service
public class FileUploadService {

    private final String UPLOAD_DIR = "C:/Users/heman/OneDrive/Desktop/Success/files";

    public String saveFile(MultipartFile file) {
        try {
            if (file.isEmpty()) {
                return "Failed: File is empty!";
            }

            // Ensure the directory exists
            Files.createDirectories(Paths.get(UPLOAD_DIR));

            // Get file name and save it to the folder
            String filePath = UPLOAD_DIR + file.getOriginalFilename();
            file.transferTo(new File(filePath));

            return "File saved successfully: " + filePath;
        } catch (IOException e) {
            return "File upload failed: " + e.getMessage();
        }
    }
}
