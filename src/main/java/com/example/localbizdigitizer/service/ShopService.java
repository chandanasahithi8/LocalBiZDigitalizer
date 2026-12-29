package com.example.localbizdigitizer.service;

import com.example.localbizdigitizer.entity.Shop;
import com.example.localbizdigitizer.repository.ShopRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class ShopService {

    private final ShopRepository shopRepository;

    public ShopService(ShopRepository shopRepository) {
        this.shopRepository = shopRepository;
    }

    public Shop addShop(Shop shop) {
        return shopRepository.save(shop);
    }

    public List<Shop> getNearbyShops(double latitude,
                                     double longitude,
                                     double radius) {

        List<Shop> allShops = shopRepository.findAll();
        List<Shop> nearbyShops = new ArrayList<>();

        for (Shop shop : allShops) {

            double distance = calculateDistance(
                    latitude,
                    longitude,
                    shop.getLatitude(),
                    shop.getLongitude()
            );

            if (distance <= radius) {
                nearbyShops.add(shop);
            }
        }

        return nearbyShops;
    }

    private double calculateDistance(double lat1,
                                     double lon1,
                                     double lat2,
                                     double lon2) {

        final int EARTH_RADIUS_KM = 6371;

        double latDistance = Math.toRadians(lat2 - lat1);
        double lonDistance = Math.toRadians(lon2 - lon1);

        double a = Math.sin(latDistance / 2) * Math.sin(latDistance / 2)
                + Math.cos(Math.toRadians(lat1))
                * Math.cos(Math.toRadians(lat2))
                * Math.sin(lonDistance / 2)
                * Math.sin(lonDistance / 2);

        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

        return EARTH_RADIUS_KM * c;
    }
}