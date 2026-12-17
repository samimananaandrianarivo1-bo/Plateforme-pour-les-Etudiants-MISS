package com.aemiss.service;

import com.aemiss.dto.MemberDto;
import com.aemiss.entity.MembershipStatus;
import java.util.List;

public interface MemberService {
    List<MemberDto> getAllMembers();
    List<MemberDto> searchMembers(String keyword);
    MemberDto getMemberById(Long id);
    MemberDto getMemberByUserId(Long userId);
    MemberDto updateMembershipStatus(Long id, MembershipStatus status);
    MemberDto updateProfile(Long id, MemberDto dto);
    void deleteMember(Long id);
}
