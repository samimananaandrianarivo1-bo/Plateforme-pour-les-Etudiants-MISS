package com.aemiss.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;

public class EventDto {
    private Long id;

    @NotBlank
    private String title;

    private String description;
    private String location;

    @NotNull
    private LocalDateTime eventDate;

    private String image;
    private Integer capacity;
    private long registeredCount;

    public EventDto() {}

    public EventDto(Long id, String title, String description, String location,
                    LocalDateTime eventDate, String image, Integer capacity, long registeredCount) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.location = location;
        this.eventDate = eventDate;
        this.image = image;
        this.capacity = capacity;
        this.registeredCount = registeredCount;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public LocalDateTime getEventDate() { return eventDate; }
    public void setEventDate(LocalDateTime eventDate) { this.eventDate = eventDate; }
    public String getImage() { return image; }
    public void setImage(String image) { this.image = image; }
    public Integer getCapacity() { return capacity; }
    public void setCapacity(Integer capacity) { this.capacity = capacity; }
    public long getRegisteredCount() { return registeredCount; }
    public void setRegisteredCount(long registeredCount) { this.registeredCount = registeredCount; }
}
