package com.aemiss.repository;

import com.aemiss.entity.EventRegistration;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface EventRegistrationRepository extends JpaRepository<EventRegistration, Long> {
    List<EventRegistration> findByEventId(Long eventId);
    List<EventRegistration> findByMemberId(Long memberId);
    Optional<EventRegistration> findByMemberIdAndEventId(Long memberId, Long eventId);
    long countByEventId(Long eventId);
    boolean existsByMemberIdAndEventId(Long memberId, Long eventId);
}
