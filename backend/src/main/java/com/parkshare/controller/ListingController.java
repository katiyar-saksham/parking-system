package com.parkshare.controller;

import com.parkshare.dto.AvailabilityRuleRequest;
import com.parkshare.dto.AvailabilityRuleResponse;
import com.parkshare.dto.ListingRequest;
import com.parkshare.dto.ListingResponse;
import com.parkshare.service.ListingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/listings")
@RequiredArgsConstructor
public class ListingController {

    private final ListingService listingService;

    @PostMapping
    public ResponseEntity<ListingResponse> create(
            Authentication authentication,
            @Valid @RequestBody ListingRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(listingService.create(authentication.getName(), request));
    }

    @GetMapping("/mine")
    public ResponseEntity<List<ListingResponse>> getMine(Authentication authentication) {
        return ResponseEntity.ok(listingService.getMine(authentication.getName()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ListingResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(listingService.getById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ListingResponse> update(
            @PathVariable Long id,
            Authentication authentication,
            @Valid @RequestBody ListingRequest request) {
        return ResponseEntity.ok(listingService.update(id, authentication.getName(), request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deactivate(
            @PathVariable Long id,
            Authentication authentication) {
        listingService.deactivate(id, authentication.getName());
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/availability")
    public ResponseEntity<AvailabilityRuleResponse> addRule(
            @PathVariable Long id,
            Authentication authentication,
            @Valid @RequestBody AvailabilityRuleRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(listingService.addRule(id, authentication.getName(), request));
    }

    @GetMapping("/{id}/availability")
    public ResponseEntity<List<AvailabilityRuleResponse>> getRules(@PathVariable Long id) {
        return ResponseEntity.ok(listingService.getRules(id));
    }

    @DeleteMapping("/{id}/availability/{ruleId}")
    public ResponseEntity<Void> deleteRule(
            @PathVariable Long id,
            @PathVariable Long ruleId,
            Authentication authentication) {
        listingService.deleteRule(id, ruleId, authentication.getName());
        return ResponseEntity.noContent().build();
    }
}
