package com.urbanpark.repository;

import com.urbanpark.entity.AvailabilityRule;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.DayOfWeek;
import java.time.LocalTime;
import java.util.List;

public interface AvailabilityRuleRepository extends JpaRepository<AvailabilityRule, Long> {

    List<AvailabilityRule> findByListingId(Long listingId);

    List<AvailabilityRule> findByListingIdAndDayOfWeek(Long listingId, DayOfWeek dayOfWeek);

    boolean existsByListingIdAndDayOfWeekAndStartTimeLessThanEqualAndEndTimeGreaterThanEqual(
            Long listingId, DayOfWeek dayOfWeek, LocalTime start, LocalTime end);
}
