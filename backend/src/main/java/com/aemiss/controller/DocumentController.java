package com.aemiss.controller;

import com.aemiss.dto.DocumentDto;
import com.aemiss.security.UserDetailsImpl;
import com.aemiss.service.DocumentService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/documents")
public class DocumentController {

    private final DocumentService documentService;

    public DocumentController(DocumentService documentService) {
        this.documentService = documentService;
    }

    @GetMapping
    public ResponseEntity<List<DocumentDto>> getAll(@RequestParam(required = false) String category) {
        if (category != null) return ResponseEntity.ok(documentService.getByCategory(category));
        return ResponseEntity.ok(documentService.getAll());
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','BUREAU_MEMBER')")
    public ResponseEntity<DocumentDto> create(@Valid @RequestBody DocumentDto dto, @AuthenticationPrincipal UserDetailsImpl principal) {
        return ResponseEntity.ok(documentService.create(dto, principal.getId()));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','BUREAU_MEMBER')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        documentService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
