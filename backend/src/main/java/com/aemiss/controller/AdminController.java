package com.aemiss.controller;

import com.aemiss.dto.DashboardStatsDto;
import com.aemiss.dto.MessageResponse;
import com.aemiss.entity.Role;
import com.aemiss.entity.User;
import com.aemiss.service.ContactService;
import com.aemiss.service.DashboardService;
import com.aemiss.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/** Administrator-only endpoints: user management and dashboard statistics. */
@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final UserService userService;
    private final DashboardService dashboardService;
    private final ContactService contactService;

    public AdminController(UserService userService, DashboardService dashboardService, ContactService contactService) {
        this.userService = userService;
        this.dashboardService = dashboardService;
        this.contactService = contactService;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardStatsDto> dashboard() {
        return ResponseEntity.ok(dashboardService.getStats());
    }

    @GetMapping("/users")
    public ResponseEntity<List<User>> getUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @PatchMapping("/users/{id}/role")
    public ResponseEntity<User> updateRole(@PathVariable Long id, @RequestParam Role role) {
        return ResponseEntity.ok(userService.updateRole(id, role));
    }

    @PatchMapping("/users/{id}/toggle")
    public ResponseEntity<MessageResponse> toggleUser(@PathVariable Long id) {
        return ResponseEntity.ok(userService.toggleEnabled(id));
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/messages")
    public ResponseEntity<?> getMessages() {
        return ResponseEntity.ok(contactService.getAll());
    }

    @PatchMapping("/messages/{id}/read")
    public ResponseEntity<Void> markRead(@PathVariable Long id) {
        contactService.markAsRead(id);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/messages/{id}")
    public ResponseEntity<Void> deleteMessage(@PathVariable Long id) {
        contactService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
