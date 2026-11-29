package com.urbanpark.repository;

import com.urbanpark.entity.enums.BookingStatus;

public interface StatusCountProjection {
    BookingStatus getStatus();
    Long getCnt();
}
