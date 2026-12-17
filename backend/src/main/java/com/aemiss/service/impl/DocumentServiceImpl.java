package com.aemiss.service.impl;

import com.aemiss.dto.DocumentDto;
import com.aemiss.entity.Document;
import com.aemiss.entity.User;
import com.aemiss.exception.ResourceNotFoundException;
import com.aemiss.repository.DocumentRepository;
import com.aemiss.repository.UserRepository;
import com.aemiss.service.DocumentService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class DocumentServiceImpl implements DocumentService {

    private final DocumentRepository documentRepository;
    private final UserRepository userRepository;

    public DocumentServiceImpl(DocumentRepository documentRepository, UserRepository userRepository) {
        this.documentRepository = documentRepository;
        this.userRepository = userRepository;
    }

    private DocumentDto toDto(Document d) {
        DocumentDto dto = new DocumentDto();
        dto.setId(d.getId());
        dto.setTitle(d.getTitle());
        dto.setFileUrl(d.getFileUrl());
        dto.setCategory(d.getCategory());
        dto.setUploadDate(d.getUploadDate());
        return dto;
    }

    @Override
    public List<DocumentDto> getAll() {
        return documentRepository.findAllByOrderByUploadDateDesc().stream().map(this::toDto).collect(Collectors.toList());
    }

    @Override
    public List<DocumentDto> getByCategory(String category) {
        return documentRepository.findByCategoryOrderByUploadDateDesc(category).stream().map(this::toDto).collect(Collectors.toList());
    }

    @Override
    @Transactional
    public DocumentDto create(DocumentDto dto, Long uploaderUserId) {
        User uploader = userRepository.findById(uploaderUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Document doc = new Document();
        doc.setTitle(dto.getTitle());
        doc.setFileUrl(dto.getFileUrl());
        doc.setCategory(dto.getCategory());
        doc.setUploadedBy(uploader);
        return toDto(documentRepository.save(doc));
    }

    @Override
    @Transactional
    public void delete(Long id) {
        if (!documentRepository.existsById(id)) {
            throw new ResourceNotFoundException("Document not found with id: " + id);
        }
        documentRepository.deleteById(id);
    }
}
