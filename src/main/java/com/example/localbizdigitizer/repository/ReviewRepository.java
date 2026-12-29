package com.example.localbizdigitizer.repository;

import com.example.localbizdigitizer.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, Long> {

    List<Review> findByShopId(Long shopId);
}