package com.aemiss.service;

import com.aemiss.dto.DocumentDto;
import java.util.List;

public interface DocumentService {
    List<DocumentDto> getAll();
    List<DocumentDto> getByCategory(String category);
    DocumentDto create(DocumentDto dto, Long uploaderUserId);
    void delete(Long id);
}
