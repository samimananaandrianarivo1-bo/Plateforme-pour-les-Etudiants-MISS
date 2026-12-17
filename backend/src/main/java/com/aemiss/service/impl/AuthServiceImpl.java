package com.aemiss.service.impl;

import com.aemiss.dto.*;
import com.aemiss.entity.*;
import com.aemiss.exception.BadRequestException;
import com.aemiss.repository.MemberRepository;
import com.aemiss.repository.UserRepository;
import com.aemiss.security.JwtUtils;
import com.aemiss.security.UserDetailsImpl;
import com.aemiss.service.AuthService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class AuthServiceImpl implements AuthService {

    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final MemberRepository memberRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtils jwtUtils;

    public AuthServiceImpl(AuthenticationManager authenticationManager,
                           UserRepository userRepository,
                           MemberRepository memberRepository,
                           PasswordEncoder passwordEncoder,
                           JwtUtils jwtUtils) {
        this.authenticationManager = authenticationManager;
        this.userRepository = userRepository;
        this.memberRepository = memberRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtils = jwtUtils;
    }

    @Override
    public JwtResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));
        SecurityContextHolder.getContext().setAuthentication(authentication);

        String jwt = jwtUtils.generateJwtToken(authentication);
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        String role = userDetails.getAuthorities().iterator().next().getAuthority().replace("ROLE_", "");

        return new JwtResponse(jwt, userDetails.getId(), userDetails.getEmail(),
                userDetails.getFirstName(), userDetails.getLastName(), role);
    }

    @Override
    @Transactional
    public MessageResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email already in use");
        }

        User user = new User();
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(Role.VISITOR); // default; upgraded to STUDENT_MEMBER once approved, or ADMIN manually
        user.setEnabled(true);
        user = userRepository.save(user);

        // If a student number is provided, create the associated Member profile (pending approval)
        if (request.getStudentNumber() != null && !request.getStudentNumber().isBlank()) {
            Member member = new Member();
            member.setStudentNumber(request.getStudentNumber());
            member.setLevel(request.getLevel());
            member.setSpecialization(request.getSpecialization());
            member.setPhone(request.getPhone());
            member.setMembershipStatus(MembershipStatus.PENDING);
            member.setJoinDate(LocalDate.now());
            member.setUser(user);
            memberRepository.save(member);
            user.setRole(Role.STUDENT_MEMBER);
            userRepository.save(user);
        }

        return new MessageResponse("Registration successful. You can now log in.");
    }

    @Override
    @Transactional
    public MessageResponse forgotPassword(ForgotPasswordRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BadRequestException("No account found with this email"));

        String token = UUID.randomUUID().toString();
        user.setResetToken(token);
        user.setResetTokenExpiry(LocalDateTime.now().plusHours(1));
        userRepository.save(user);

        // In production: send an email containing a reset link with this token.
        // e.g. mailService.sendResetLink(user.getEmail(), token);

        return new MessageResponse("Password reset instructions have been sent to your email.");
    }

    @Override
    @Transactional
    public MessageResponse resetPassword(ResetPasswordRequest request) {
        User user = userRepository.findByResetToken(request.getToken())
                .orElseThrow(() -> new BadRequestException("Invalid or expired reset token"));

        if (user.getResetTokenExpiry() == null || user.getResetTokenExpiry().isBefore(LocalDateTime.now())) {
            throw new BadRequestException("Reset token has expired");
        }

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        user.setResetToken(null);
        user.setResetTokenExpiry(null);
        userRepository.save(user);

        return new MessageResponse("Password has been reset successfully.");
    }
}
