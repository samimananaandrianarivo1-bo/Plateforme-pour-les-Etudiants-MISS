package com.aemiss.service;

import com.aemiss.dto.NewsDto;
import java.util.List;

public interface NewsService {
    List<NewsDto> getAllNews();
    List<NewsDto> getByCategory(String category);
    List<NewsDto> search(String keyword);
    NewsDto getById(Long id);
    NewsDto create(NewsDto dto, Long authorUserId);
    NewsDto update(Long id, NewsDto dto);
    void delete(Long id);
}
