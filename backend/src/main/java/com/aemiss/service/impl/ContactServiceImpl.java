package com.aemiss.service.impl;

import com.aemiss.dto.ContactMessageDto;
import com.aemiss.entity.ContactMessage;
import com.aemiss.exception.ResourceNotFoundException;
import com.aemiss.repository.ContactMessageRepository;
import com.aemiss.service.ContactService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ContactServiceImpl implements ContactService {

    private final ContactMessageRepository contactMessageRepository;

    public ContactServiceImpl(ContactMessageRepository contactMessageRepository) {
        this.contactMessageRepository = contactMessageRepository;
    }

    private ContactMessageDto toDto(ContactMessage c) {
        ContactMessageDto dto = new ContactMessageDto();
        dto.setId(c.getId());
        dto.setName(c.getName());
        dto.setEmail(c.getEmail());
        dto.setSubject(c.getSubject());
        dto.setMessage(c.getMessage());
        return dto;
    }

    @Override
    @Transactional
    public ContactMessageDto submit(ContactMessageDto dto) {
        ContactMessage message = new ContactMessage();
        message.setName(dto.getName());
        message.setEmail(dto.getEmail());
        message.setSubject(dto.getSubject());
        message.setMessage(dto.getMessage());
        return toDto(contactMessageRepository.save(message));
    }

    @Override
    public List<ContactMessageDto> getAll() {
        return contactMessageRepository.findAllByOrderByCreatedAtDesc().stream().map(this::toDto).collect(Collectors.toList());
    }

    @Override
    @Transactional
    public void markAsRead(Long id) {
        ContactMessage message = contactMessageRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Message not found"));
        message.setRead(true);
        contactMessageRepository.save(message);
    }

    @Override
    @Transactional
    public void delete(Long id) {
        if (!contactMessageRepository.existsById(id)) {
            throw new ResourceNotFoundException("Message not found");
        }
        contactMessageRepository.deleteById(id);
    }
}
