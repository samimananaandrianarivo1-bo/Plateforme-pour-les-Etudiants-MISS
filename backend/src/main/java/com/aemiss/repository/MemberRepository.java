package com.aemiss.repository;

import com.aemiss.entity.Member;
import com.aemiss.entity.MembershipStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface MemberRepository extends JpaRepository<Member, Long> {
    Optional<Member> findByUserId(Long userId);
    Optional<Member> findByStudentNumber(String studentNumber);
    long countByMembershipStatus(MembershipStatus status);

    @Query("SELECT m FROM Member m WHERE " +
           "LOWER(m.user.firstName) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(m.user.lastName) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(m.studentNumber) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(m.specialization) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Member> search(@Param("keyword") String keyword);
}
