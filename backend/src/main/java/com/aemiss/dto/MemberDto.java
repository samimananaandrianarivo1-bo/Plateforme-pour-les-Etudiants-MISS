package com.aemiss.dto;

import com.aemiss.entity.MembershipStatus;

public class MemberDto {
    private Long id;
    private String studentNumber;
    private String level;
    private String specialization;
    private String phone;
    private String photo;
    private MembershipStatus membershipStatus;
    private String firstName;
    private String lastName;
    private String email;

    public MemberDto() {}

    public MemberDto(Long id, String studentNumber, String level, String specialization,
                     String phone, String photo, MembershipStatus membershipStatus,
                     String firstName, String lastName, String email) {
        this.id = id;
        this.studentNumber = studentNumber;
        this.level = level;
        this.specialization = specialization;
        this.phone = phone;
        this.photo = photo;
        this.membershipStatus = membershipStatus;
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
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
    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }
    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
}
