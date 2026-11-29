package com.urbanpark.repository;

import com.urbanpark.entity.Booking;
import com.urbanpark.entity.enums.BookingStatus;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT b FROM Booking b WHERE b.listing.id = :listingId AND b.status IN :statuses AND b.startTime < :end AND b.endTime > :start")
    List<Booking> findOverlappingForUpdate(
            @Param("listingId") Long listingId,
            @Param("statuses") List<BookingStatus> statuses,
            @Param("start") LocalDateTime start,
            @Param("end") LocalDateTime end);

    @Query("SELECT b FROM Booking b JOIN FETCH b.listing JOIN FETCH b.driver WHERE b.driver.id = :driverId ORDER BY b.startTime DESC")
    List<Booking> findByDriverWithDetails(@Param("driverId") Long driverId);

    @Query("SELECT b FROM Booking b JOIN FETCH b.listing l JOIN FETCH l.owner JOIN FETCH b.driver WHERE b.id = :id")
    Optional<Booking> findByIdWithDetails(@Param("id") Long id);
}
