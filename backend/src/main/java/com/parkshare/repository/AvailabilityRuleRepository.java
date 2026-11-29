package com.parkshare.repository;

import com.parkshare.entity.AvailabilityRule;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AvailabilityRuleRepository extends JpaRepository<AvailabilityRule, Long> {
}
