package com.aemiss.service;

import com.aemiss.dto.MessageResponse;
import com.aemiss.entity.Role;
import com.aemiss.entity.User;
import java.util.List;

public interface UserService {
    List<User> getAllUsers();
    User getUserById(Long id);
    User updateRole(Long id, Role role);
    MessageResponse toggleEnabled(Long id);
    void deleteUser(Long id);
}
