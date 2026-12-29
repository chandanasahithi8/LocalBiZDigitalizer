package com.example.localbizdigitizer.controller;

import com.example.localbizdigitizer.service.AIService;
import com.example.localbizdigitizer.service.ReviewService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
public class AIController {

    private final AIService aiService;
    private final ReviewService reviewService;

    public AIController(AIService aiService,
                        ReviewService reviewService) {
        this.aiService = aiService;
        this.reviewService = reviewService;
    }

    @PostMapping("/analyze")
    public String analyze(@RequestBody String review) {
        return aiService.analyzeReview(review);
    }

    @GetMapping("/shop/{shopId}/insights")
    public String getShopInsights(@PathVariable Long shopId) {
        return reviewService.getShopInsights(shopId);
    }
}