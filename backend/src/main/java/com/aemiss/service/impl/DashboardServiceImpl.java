package com.aemiss.service.impl;

import com.aemiss.dto.DashboardStatsDto;
import com.aemiss.entity.MembershipStatus;
import com.aemiss.repository.*;
import com.aemiss.service.DashboardService;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class DashboardServiceImpl implements DashboardService {

    private final UserRepository userRepository;
    private final MemberRepository memberRepository;
    private final EventRepository eventRepository;
    private final NewsRepository newsRepository;
    private final DocumentRepository documentRepository;
    private final ContactMessageRepository contactMessageRepository;

    public DashboardServiceImpl(UserRepository userRepository,
                                MemberRepository memberRepository,
                                EventRepository eventRepository,
                                NewsRepository newsRepository,
                                DocumentRepository documentRepository,
                                ContactMessageRepository contactMessageRepository) {
        this.userRepository = userRepository;
        this.memberRepository = memberRepository;
        this.eventRepository = eventRepository;
        this.newsRepository = newsRepository;
        this.documentRepository = documentRepository;
        this.contactMessageRepository = contactMessageRepository;
    }

    @Override
    public DashboardStatsDto getStats() {
        return new DashboardStatsDto(
                userRepository.count(),
                memberRepository.count(),
                memberRepository.countByMembershipStatus(MembershipStatus.ACTIVE),
                eventRepository.count(),
                eventRepository.findByEventDateAfterOrderByEventDateAsc(LocalDateTime.now()).size(),
                newsRepository.count(),
                documentRepository.count(),
                contactMessageRepository.countByIsReadFalse()
        );
    }
}
