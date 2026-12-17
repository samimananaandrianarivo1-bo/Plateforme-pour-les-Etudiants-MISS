package com.aemiss.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

/** Extended profile for a User who is a registered association member. */
@Entity
@Table(name = "members")
public class Member {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "student_number", nullable = false, unique = true, length = 50)
    private String studentNumber;

    @Column(length = 50)
    private String level; // L1, L2, L3, M1, M2

    @Column(length = 100)
    private String specialization; // Math, Info, Stats, Systems

    @Column(length = 30)
    private String phone;

    private String photo;

    @Enumerated(EnumType.STRING)
    @Column(name = "membership_status", nullable = false, length = 20)
    private MembershipStatus membershipStatus = MembershipStatus.PENDING;

    @Column(name = "join_date")
    private LocalDate joinDate;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    public Member() {}

    public Member(Long id, String studentNumber, String level, String specialization,
                  String phone, String photo, MembershipStatus membershipStatus,
                  LocalDate joinDate, User user) {
        this.id = id;
        this.studentNumber = studentNumber;
        this.level = level;
        this.specialization = specialization;
        this.phone = phone;
        this.photo = photo;
        this.membershipStatus = membershipStatus;
        this.joinDate = joinDate;
        this.user = user;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getStudentNumber() { return studentNumber; }
    public void setStudentNumber(String studentNumber) { this.studentNumber = studentNumber; }
    public String getLevel() { return level; }
    public void setLevel(String level) { this.level = level; }
    public String getSpecialization() { return specialization; }
    public void setSpecialization(String specialization) { this.specialization = specialization; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getPhoto() { return photo; }
    public void setPhoto(String photo) { this.photo = photo; }
    public MembershipStatus getMembershipStatus() { return membershipStatus; }
    public void setMembershipStatus(MembershipStatus membershipStatus) { this.membershipStatus = membershipStatus; }
    public LocalDate getJoinDate() { return joinDate; }
    public void setJoinDate(LocalDate joinDate) { this.joinDate = joinDate; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
}
