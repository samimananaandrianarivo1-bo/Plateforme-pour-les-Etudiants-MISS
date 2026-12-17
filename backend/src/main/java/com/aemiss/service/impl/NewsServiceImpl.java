package com.aemiss.service.impl;

import com.aemiss.dto.NewsDto;
import com.aemiss.entity.News;
import com.aemiss.entity.User;
import com.aemiss.exception.ResourceNotFoundException;
import com.aemiss.repository.NewsRepository;
import com.aemiss.repository.UserRepository;
import com.aemiss.service.NewsService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class NewsServiceImpl implements NewsService {

    private final NewsRepository newsRepository;
    private final UserRepository userRepository;

    public NewsServiceImpl(NewsRepository newsRepository, UserRepository userRepository) {
        this.newsRepository = newsRepository;
        this.userRepository = userRepository;
    }

    private NewsDto toDto(News n) {
        NewsDto dto = new NewsDto();
        dto.setId(n.getId());
        dto.setTitle(n.getTitle());
        dto.setContent(n.getContent());
        dto.setImage(n.getImage());
        dto.setCategory(n.getCategory());
        dto.setCreatedAt(n.getCreatedAt());
        dto.setAuthorName(n.getCreatedBy() != null ?
                n.getCreatedBy().getFirstName() + " " + n.getCreatedBy().getLastName() : "AEMISS");
        return dto;
    }

    @Override
    public List<NewsDto> getAllNews() {
        return newsRepository.findAllByOrderByCreatedAtDesc().stream().map(this::toDto).collect(Collectors.toList());
    }

    @Override
    public List<NewsDto> getByCategory(String category) {
        return newsRepository.findByCategoryOrderByCreatedAtDesc(category).stream().map(this::toDto).collect(Collectors.toList());
    }

    @Override
    public List<NewsDto> search(String keyword) {
        return newsRepository.search(keyword).stream().map(this::toDto).collect(Collectors.toList());
    }

    @Override
    public NewsDto getById(Long id) {
        return newsRepository.findById(id).map(this::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("News not found with id: " + id));
    }

    @Override
    @Transactional
    public NewsDto create(NewsDto dto, Long authorUserId) {
        User author = userRepository.findById(authorUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        News news = new News();
        news.setTitle(dto.getTitle());
        news.setContent(dto.getContent());
        news.setImage(dto.getImage());
        news.setCategory(dto.getCategory());
        news.setCreatedBy(author);
        return toDto(newsRepository.save(news));
    }

    @Override
    @Transactional
    public NewsDto update(Long id, NewsDto dto) {
        News news = newsRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("News not found with id: " + id));
        news.setTitle(dto.getTitle());
        news.setContent(dto.getContent());
        if (dto.getImage() != null) news.setImage(dto.getImage());
        news.setCategory(dto.getCategory());
        return toDto(newsRepository.save(news));
    }

    @Override
    @Transactional
    public void delete(Long id) {
        if (!newsRepository.existsById(id)) {
            throw new ResourceNotFoundException("News not found with id: " + id);
        }
        newsRepository.deleteById(id);
    }
}
