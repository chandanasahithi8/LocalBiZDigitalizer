package com.example.localbizdigitizer.service;

import com.example.localbizdigitizer.entity.Review;
import com.google.genai.Client;
import com.google.genai.types.GenerateContentResponse;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AIService {

    private final Client client;

    public AIService() {
        this.client = new Client();
    }

    // ======================================================
    // ANALYZE ONE REVIEW
    // ======================================================

    public String analyzeReview(String review) {

        String prompt = """
                Analyze this customer review for a small local business.

                Customer review:
                %s

                Provide:
                1. Sentiment
                2. Positive points
                3. Problems mentioned
                4. Specific business improvement suggestions

                Keep the response simple and practical for a small shopkeeper.
                """.formatted(review);

        return generateAIResponse(prompt);
    }


    // ======================================================
    // ANALYZE ALL REVIEWS OF A SHOP
    // ======================================================

    public String analyzeShopReviews(List<Review> reviews) {

        if (reviews == null || reviews.isEmpty()) {

            return "There are no reviews available for this shop.";
        }

        StringBuilder reviewText = new StringBuilder();

        for (Review review : reviews) {

            reviewText.append(
                    "Rating: "
                            + review.getRating()
                            + "/5\n"
            );

            reviewText.append(
                    "Review: "
                            + review.getComment()
                            + "\n\n"
            );
        }

        String prompt = """
                Analyze the following customer reviews for a small local business.

                Customer Reviews:

                %s

                Provide:

                1. Overall Sentiment
                2. Common Positive Points
                3. Common Problems or Complaints
                4. Specific Improvement Suggestions for the Business

                Identify common patterns across the reviews.

                Keep the response simple, practical and useful
                for a small shopkeeper.
                """.formatted(reviewText.toString());

        return generateAIResponse(prompt);
    }


    // ======================================================
    // COMMON AI METHOD
    // ======================================================

    private String generateAIResponse(String prompt) {

        String[] models = {
                "gemini-3.5-flash-lite",
                "gemini-3.8-flash"
        };

        for (String model : models) {

            for (int attempt = 1; attempt <= 3; attempt++) {

                try {

                    GenerateContentResponse response =
                            client.models.generateContent(
                                    model,
                                    prompt,
                                    null
                            );

                    return response.text();

                } catch (Exception e) {

                    System.out.println(
                            "AI request failed using "
                                    + model
                                    + ", attempt "
                                    + attempt
                    );

                    if (attempt < 3) {

                        try {

                            long delay =
                                    2000L * (long) Math.pow(2, attempt - 1);

                            Thread.sleep(delay);

                        } catch (InterruptedException ex) {

                            Thread.currentThread().interrupt();

                            throw new RuntimeException(ex);
                        }
                    }
                }
            }

            System.out.println(
                    "Model "
                            + model
                            + " failed. Trying next model..."
            );
        }

        throw new RuntimeException(
                "AI service is temporarily unavailable. Please try again later."
        );
    }
}