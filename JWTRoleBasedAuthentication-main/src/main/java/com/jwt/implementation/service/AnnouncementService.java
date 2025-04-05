package com.jwt.implementation.service;

import com.jwt.implementation.model.Announcement;
import com.jwt.implementation.repository.AnnouncementRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AnnouncementService {

    @Autowired
    AnnouncementRepository AnnRepo;

    public Announcement saveAnnouncement(Announcement announcement) {
        Announcement annoucement = new Announcement();
        annoucement.setUsername(announcement.getUsername());
        annoucement.setUniqueId(announcement.getUniqueId());
        annoucement.setClassName(announcement.getClassName());
        annoucement.setAnnouncement(announcement.getAnnouncement());
        annoucement.setTitle(announcement.getTitle());
        return AnnRepo.save(annoucement);
    }

    public List<Announcement> getAnnouncements(String username, String uniqueId, String className) {
        return AnnRepo.findByUsernameAndUniqueIdAndClassName(username, uniqueId, className);
    }

}
