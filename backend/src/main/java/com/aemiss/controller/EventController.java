package com.aemiss.controller;

import com.aemiss.dto.EventDto;
import com.aemiss.security.UserDetailsImpl;
import com.aemiss.service.EventService;
import com.aemiss.service.MemberService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/events")
public class EventController {

    private final EventService eventService;
    private final MemberService memberService;

    public EventController(EventService eventService, MemberService memberService) {
        this.eventService = eventService;
        this.memberService = memberService;
    }

    @GetMapping
    public ResponseEntity<List<EventDto>> getAll() {
        return ResponseEntity.ok(eventService.getAllEvents());
    }

    @GetMapping("/upcoming")
    public ResponseEntity<List<EventDto>> getUpcoming() {
        return ResponseEntity.ok(eventService.getUpcomingEvents());
    }

    @GetMapping("/past")
    public ResponseEntity<List<EventDto>> getPast() {
        return ResponseEntity.ok(eventService.getPastEvents());
    }

    @GetMapping("/{id}")
    public ResponseEntity<EventDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(eventService.getEventById(id));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','BUREAU_MEMBER')")
    public ResponseEntity<EventDto> create(@Valid @RequestBody EventDto dto,
                                            @AuthenticationPrincipal UserDetailsImpl principal) {
        return ResponseEntity.ok(eventService.createEvent(dto, principal.getId()));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','BUREAU_MEMBER')")
    public ResponseEntity<EventDto> update(@PathVariable Long id, @Valid @RequestBody EventDto dto) {
        return ResponseEntity.ok(eventService.updateEvent(id, dto));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','BUREAU_MEMBER')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        eventService.deleteEvent(id);
        return ResponseEntity.noContent().build();
    }

    /** Registers the currently logged-in member to an event. */
    @PostMapping("/{id}/register")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<?> registerToEvent(@PathVariable Long id, @AuthenticationPrincipal UserDetailsImpl principal) {
        Long memberId = memberService.getMemberByUserId(principal.getId()).getId();
        eventService.registerMemberToEvent(id, memberId);
        return ResponseEntity.ok().build();
    }

    @PatchMapping("/{eventId}/attendance/{memberId}")
    @PreAuthorize("hasAnyRole('ADMIN','BUREAU_MEMBER')")
    public ResponseEntity<Void> markAttendance(@PathVariable Long eventId, @PathVariable Long memberId,
                                                @RequestParam boolean attended) {
        eventService.markAttendance(eventId, memberId, attended);
        return ResponseEntity.ok().build();
    }
}
