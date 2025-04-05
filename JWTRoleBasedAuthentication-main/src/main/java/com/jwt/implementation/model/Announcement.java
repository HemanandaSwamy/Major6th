package com.jwt.implementation.model;

import lombok.Data;
import lombok.Getter;
import lombok.Setter;

import javax.persistence.*;

@Setter
@Getter
@Entity
@Data
public class Announcement {
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long id;
        private String title;
        private String username;
        private String uniqueId;
        private String className;
        private String classId;

        @Column(length = 2500)
        private String announcement;

}
