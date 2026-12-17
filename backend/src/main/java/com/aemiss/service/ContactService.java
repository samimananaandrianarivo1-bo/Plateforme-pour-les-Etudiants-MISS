package com.aemiss.service;

import com.aemiss.dto.ContactMessageDto;
import java.util.List;

public interface ContactService {
    ContactMessageDto submit(ContactMessageDto dto);
    List<ContactMessageDto> getAll();
    void markAsRead(Long id);
    void delete(Long id);
}
