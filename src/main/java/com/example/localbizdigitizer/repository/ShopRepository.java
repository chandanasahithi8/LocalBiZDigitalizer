package com.example.localbizdigitizer.repository;

import com.example.localbizdigitizer.entity.Shop;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ShopRepository extends JpaRepository<Shop, Long> {
}