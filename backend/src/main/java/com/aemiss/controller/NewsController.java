package com.aemiss.controller;

import com.aemiss.dto.NewsDto;
import com.aemiss.security.UserDetailsImpl;
import com.aemiss.service.NewsService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/news")
public class NewsController {

    private final NewsService newsService;

    public NewsController(NewsService newsService) {
        this.newsService = newsService;
    }

    @GetMapping
    public ResponseEntity<List<NewsDto>> getAll(@RequestParam(required = false) String category) {
        if (category != null) return ResponseEntity.ok(newsService.getByCategory(category));
        return ResponseEntity.ok(newsService.getAllNews());
    }

    @GetMapping("/search")
    public ResponseEntity<List<NewsDto>> search(@RequestParam String keyword) {
        return ResponseEntity.ok(newsService.search(keyword));
    }

    @GetMapping("/{id}")
    public ResponseEntity<NewsDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(newsService.getById(id));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','BUREAU_MEMBER')")
    public ResponseEntity<NewsDto> create(@Valid @RequestBody NewsDto dto, @AuthenticationPrincipal UserDetailsImpl principal) {
        return ResponseEntity.ok(newsService.create(dto, principal.getId()));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','BUREAU_MEMBER')")
    public ResponseEntity<NewsDto> update(@PathVariable Long id, @Valid @RequestBody NewsDto dto) {
        return ResponseEntity.ok(newsService.update(id, dto));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','BUREAU_MEMBER')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        newsService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
