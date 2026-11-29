package com.parkshare.dto;

import com.parkshare.entity.enums.Role;

public record UserMeResponse(
        Long id,
        String name,
        String email,
        String phone,
        Role role
) {
}
