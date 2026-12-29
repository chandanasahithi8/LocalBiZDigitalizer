package com.example.localbizdigitizer.service;

import com.example.localbizdigitizer.entity.Review;
import com.example.localbizdigitizer.repository.ReviewRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final AIService aiService;

    public ReviewService(ReviewRepository reviewRepository,
                         AIService aiService) {
        this.reviewRepository = reviewRepository;
        this.aiService = aiService;
    }

    public Review addReview(Review review) {

        // Send customer comment to AI
        String aiResult = aiService.analyzeReview(review.getComment());

        // Store AI-generated suggestions in the review
        review.setAiSuggestion(aiResult);

        // Save review + AI suggestion in database
        return reviewRepository.save(review);
    }

    public List<Review> getReviewsForShop(Long shopId) {
        return reviewRepository.findByShopId(shopId);
    }
    public String getShopInsights(Long shopId) {

        List<Review> reviews = reviewRepository.findByShopId(shopId);

        if (reviews.isEmpty()) {
            return "No reviews available for this shop.";
        }

        return aiService.analyzeShopReviews(reviews);
    }
}