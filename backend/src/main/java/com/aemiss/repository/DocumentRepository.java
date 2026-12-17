package com.aemiss.repository;

import com.aemiss.entity.Document;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DocumentRepository extends JpaRepository<Document, Long> {
    List<Document> findByCategoryOrderByUploadDateDesc(String category);
    List<Document> findAllByOrderByUploadDateDesc();
}
