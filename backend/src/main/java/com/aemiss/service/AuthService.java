package com.aemiss.service;

import com.aemiss.dto.*;

public interface AuthService {
    JwtResponse login(LoginRequest request);
    MessageResponse register(RegisterRequest request);
    MessageResponse forgotPassword(ForgotPasswordRequest request);
    MessageResponse resetPassword(ResetPasswordRequest request);
}
