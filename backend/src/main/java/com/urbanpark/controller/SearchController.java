package com.urbanpark.controller;

import com.urbanpark.dto.SearchResultResponse;
import com.urbanpark.entity.enums.VehicleType;
import com.urbanpark.service.SearchService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@RestController
@RequestMapping("/api/search")
@RequiredArgsConstructor
public class SearchController {

    private final SearchService searchService;

    @GetMapping
    public ResponseEntity<List<SearchResultResponse>> search(
            @RequestParam Double lat,
            @RequestParam Double lng,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam @DateTimeFormat(pattern = "HH:mm") LocalTime startTime,
            @RequestParam @DateTimeFormat(pattern = "HH:mm") LocalTime endTime,
            @RequestParam(defaultValue = "3") Double radiusKm,
            @RequestParam(required = false) VehicleType vehicleType) {

        return ResponseEntity.ok(searchService.search(lat, lng, date, startTime, endTime, radiusKm, vehicleType));
    }
}
