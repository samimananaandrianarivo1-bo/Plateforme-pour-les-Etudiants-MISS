package com.aemiss.dto;

import jakarta.validation.constraints.NotBlank;
import java.time.LocalDateTime;

public class DocumentDto {
    private Long id;

    @NotBlank
    private String title;

    private String fileUrl;
    private String category;
    private LocalDateTime uploadDate;

    public DocumentDto() {}

    public DocumentDto(Long id, String title, String fileUrl, String category, LocalDateTime uploadDate) {
        this.id = id;
        this.title = title;
        this.fileUrl = fileUrl;
        this.category = category;
        this.uploadDate = uploadDate;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getFileUrl() { return fileUrl; }
    public void setFileUrl(String fileUrl) { this.fileUrl = fileUrl; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public LocalDateTime getUploadDate() { return uploadDate; }
    public void setUploadDate(LocalDateTime uploadDate) { this.uploadDate = uploadDate; }
}
