package com.jwt.implementation.model;

import javax.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
public class Assignment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String username;
    private String uniqueId;
    private String className;
    private String title;
    private String description;

    private String fileName;   // ✅ Stores the file name
    private String fileType;   // ✅ Stores the file type (e.g., PDF, PPT, XLS)

    @Lob
    @Column(columnDefinition = "LONGBLOB")
    private byte[] fileData;  // ✅ Stores the file as binary data
}
