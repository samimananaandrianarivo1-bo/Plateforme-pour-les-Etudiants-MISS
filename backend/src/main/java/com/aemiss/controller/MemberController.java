package com.aemiss.controller;

import com.aemiss.dto.MemberDto;
import com.aemiss.entity.MembershipStatus;
import com.aemiss.security.UserDetailsImpl;
import com.aemiss.service.MemberService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/members")
public class MemberController {

    private final MemberService memberService;

    public MemberController(MemberService memberService) {
        this.memberService = memberService;
    }

    /** Public member directory (approved members only exposed by service layer if desired). */
    @GetMapping("/directory")
    public ResponseEntity<List<MemberDto>> directory() {
        return ResponseEntity.ok(memberService.getAllMembers());
    }

    @GetMapping("/search")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<MemberDto>> search(@RequestParam String keyword) {
        return ResponseEntity.ok(memberService.searchMembers(keyword));
    }

    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<MemberDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(memberService.getMemberById(id));
    }

    @GetMapping("/me")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<MemberDto> getMyProfile(@AuthenticationPrincipal UserDetailsImpl principal) {
        return ResponseEntity.ok(memberService.getMemberByUserId(principal.getId()));
    }

    @PutMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<MemberDto> updateProfile(@PathVariable Long id, @RequestBody MemberDto dto) {
        return ResponseEntity.ok(memberService.updateProfile(id, dto));
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<MemberDto> updateStatus(@PathVariable Long id, @RequestParam MembershipStatus status) {
        return ResponseEntity.ok(memberService.updateMembershipStatus(id, status));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        memberService.deleteMember(id);
        return ResponseEntity.noContent().build();
    }
}
