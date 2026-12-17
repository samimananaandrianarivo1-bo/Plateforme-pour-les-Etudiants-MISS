package com.aemiss.service.impl;

import com.aemiss.dto.MemberDto;
import com.aemiss.entity.Member;
import com.aemiss.entity.MembershipStatus;
import com.aemiss.exception.ResourceNotFoundException;
import com.aemiss.repository.MemberRepository;
import com.aemiss.service.MemberService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class MemberServiceImpl implements MemberService {

    private final MemberRepository memberRepository;

    public MemberServiceImpl(MemberRepository memberRepository) {
        this.memberRepository = memberRepository;
    }

    private MemberDto toDto(Member m) {
        MemberDto dto = new MemberDto();
        dto.setId(m.getId());
        dto.setStudentNumber(m.getStudentNumber());
        dto.setLevel(m.getLevel());
        dto.setSpecialization(m.getSpecialization());
        dto.setPhone(m.getPhone());
        dto.setPhoto(m.getPhoto());
        dto.setMembershipStatus(m.getMembershipStatus());
        dto.setFirstName(m.getUser().getFirstName());
        dto.setLastName(m.getUser().getLastName());
        dto.setEmail(m.getUser().getEmail());
        return dto;
    }

    @Override
    public List<MemberDto> getAllMembers() {
        return memberRepository.findAll().stream().map(this::toDto).collect(Collectors.toList());
    }

    @Override
    public List<MemberDto> searchMembers(String keyword) {
        return memberRepository.search(keyword).stream().map(this::toDto).collect(Collectors.toList());
    }

    @Override
    public MemberDto getMemberById(Long id) {
        return memberRepository.findById(id)
                .map(this::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Member not found with id: " + id));
    }

    @Override
    public MemberDto getMemberByUserId(Long userId) {
        return memberRepository.findByUserId(userId)
                .map(this::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Member profile not found for this user"));
    }

    @Override
    @Transactional
    public MemberDto updateMembershipStatus(Long id, MembershipStatus status) {
        Member member = memberRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Member not found with id: " + id));
        member.setMembershipStatus(status);
        return toDto(memberRepository.save(member));
    }

    @Override
    @Transactional
    public MemberDto updateProfile(Long id, MemberDto dto) {
        Member member = memberRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Member not found with id: " + id));
        member.setLevel(dto.getLevel());
        member.setSpecialization(dto.getSpecialization());
        member.setPhone(dto.getPhone());
        if (dto.getPhoto() != null) member.setPhoto(dto.getPhoto());
        return toDto(memberRepository.save(member));
    }

    @Override
    @Transactional
    public void deleteMember(Long id) {
        if (!memberRepository.existsById(id)) {
            throw new ResourceNotFoundException("Member not found with id: " + id);
        }
        memberRepository.deleteById(id);
    }

    public long countByStatus(MembershipStatus status) {
        return memberRepository.countByMembershipStatus(status);
    }
}
