package com.aemiss.controller;

import com.aemiss.dto.ContactMessageDto;
import com.aemiss.service.ContactService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contact")
public class ContactController {

    private final ContactService contactService;

    public ContactController(ContactService contactService) {
        this.contactService = contactService;
    }

    @PostMapping
    public ResponseEntity<ContactMessageDto> submit(@Valid @RequestBody ContactMessageDto dto) {
        return ResponseEntity.ok(contactService.submit(dto));
    }
}
