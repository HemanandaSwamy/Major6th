package com.jwt.implementation.repository;


import com.jwt.implementation.model.Class;
import com.jwt.implementation.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ClassRepository extends JpaRepository<Class, Long> {
    Class findByUniqueKey(String uniqueKey);

    @Query(value = "SELECT * FROM classes WHERE created_by = :username AND uniqueid= :uniqueid ORDER BY id DESC", nativeQuery = true)
    List<Class> findClassesByCreator(@Param("username") String username, @Param("uniqueid") String uniqueid);

    @Query(value = "SELECT class_name FROM classes WHERE unique_key = :uniqueKey", nativeQuery = true)
    String getClassNameByUniqueKey(@Param("uniqueKey") String uniqueKey);
}

