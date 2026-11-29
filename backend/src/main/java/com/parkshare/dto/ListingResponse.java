package com.parkshare.dto;

import com.parkshare.entity.enums.VehicleType;

import java.math.BigDecimal;

public record ListingResponse(
        Long id,
        Long ownerId,
        String ownerName,
        String title,
        String description,
        String address,
        String city,
        Double latitude,
        Double longitude,
        VehicleType vehicleType,
        BigDecimal pricePerHour,
        String photoUrl,
        Boolean active
) {
}
