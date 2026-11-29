package com.urbanpark.dto;

import com.urbanpark.entity.enums.Role;

public record AuthResponse(
        String token,
        Long userId,
        String name,
        String email,
        Role role
) {
}
