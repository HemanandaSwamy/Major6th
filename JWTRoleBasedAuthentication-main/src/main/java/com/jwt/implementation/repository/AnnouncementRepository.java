package com.jwt.implementation.repository;

import com.jwt.implementation.model.Announcement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface AnnouncementRepository extends JpaRepository<Announcement, Long> {
    // Custom query methods can be defined here if needed
    Announcement save(Announcement announcement);

    @Query("SELECT a FROM Announcement a WHERE a.username = :username AND a.uniqueId = :uniqueId AND a.className = :className ORDER BY a.id DESC")
    List<Announcement> findByUsernameAndUniqueIdAndClassName(@Param("username") String username,
                                                             @Param("uniqueId") String uniqueId,
                                                             @Param("className") String className);


}
