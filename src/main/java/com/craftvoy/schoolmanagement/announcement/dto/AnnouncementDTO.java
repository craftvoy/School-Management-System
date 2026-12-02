package com.craftvoy.schoolmanagement.announcement.dto;

public class AnnouncementDTO {
    private Long id;
    private String name;
    private String description;

    public AnnouncementDTO() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDescription() { return description; }
    public void setDescription(String description) {
        this.description = description;
    }
}
