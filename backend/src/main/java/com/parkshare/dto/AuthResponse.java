package com.parkshare.dto;

import com.parkshare.entity.enums.Role;

public record AuthResponse(
        String token,
        Long userId,
        String name,
        String email,
        Role role
) {
}
