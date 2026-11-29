package com.urbanpark.controller;

import com.urbanpark.dto.BookingResponse;
import com.urbanpark.dto.EarningsResponse;
import com.urbanpark.entity.enums.BookingStatus;
import com.urbanpark.service.OwnerService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/owner")
@RequiredArgsConstructor
public class OwnerController {

    private final OwnerService ownerService;

    @GetMapping("/bookings")
    public ResponseEntity<List<BookingResponse>> getBookings(
            Authentication authentication,
            @RequestParam(required = false) BookingStatus status) {
        return ResponseEntity.ok(ownerService.getBookings(authentication.getName(), status));
    }

    @GetMapping("/earnings")
    public ResponseEntity<EarningsResponse> getEarnings(Authentication authentication) {
        return ResponseEntity.ok(ownerService.getEarnings(authentication.getName()));
    }
}
