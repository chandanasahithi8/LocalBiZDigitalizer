package com.example.localbizdigitizer.controller;

import com.example.localbizdigitizer.entity.Shop;
import com.example.localbizdigitizer.service.ShopService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/shops")
public class ShopController {

    private final ShopService shopService;

    public ShopController(ShopService shopService) {
        this.shopService = shopService;
    }

    // Add a new shop
    @PostMapping
    public Shop addShop(@RequestBody Shop shop) {
        return shopService.addShop(shop);
    }

    // Find shops near the customer's location
    @GetMapping("/nearby")
    public List<Shop> getNearbyShops(
            @RequestParam double latitude,
            @RequestParam double longitude,
            @RequestParam(defaultValue = "5") double radius) {

        return shopService.getNearbyShops(
                latitude,
                longitude,
                radius
        );
    }
}