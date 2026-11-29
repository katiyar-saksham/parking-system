package com.urbanpark.dto;

import com.urbanpark.entity.enums.Role;

public record UserMeResponse(
        Long id,
        String name,
        String email,
        String phone,
        Role role
) {
}
