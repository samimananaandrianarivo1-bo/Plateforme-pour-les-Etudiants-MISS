package com.aemiss.dto;

import jakarta.validation.constraints.NotBlank;
import java.time.LocalDateTime;

public class NewsDto {
    private Long id;

    @NotBlank
    private String title;

    @NotBlank
    private String content;

    private String image;
    private String category;
    private LocalDateTime createdAt;
    private String authorName;

    public NewsDto() {}

    public NewsDto(Long id, String title, String content, String image,
                   String category, LocalDateTime createdAt, String authorName) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.image = image;
        this.category = category;
        this.createdAt = createdAt;
        this.authorName = authorName;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    public String getImage() { return image; }
    public void setImage(String image) { this.image = image; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public String getAuthorName() { return authorName; }
    public void setAuthorName(String authorName) { this.authorName = authorName; }
}
