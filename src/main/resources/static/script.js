// ======================================================
// DEFAULT DEMO LOCATION
// ======================================================

// Used when we don't want to depend on the user's
// actual browser location.
//
// This is only for demonstrating the project.
const DEFAULT_LOCATION = {
    latitude: 17.3850,
    longitude: 78.4867
};


// ======================================================
// DEMO SHOPS
// ======================================================

// These shops are displayed if the backend does not
// return any nearby shops.
//
// Later, you can remove this section once your database
// contains real shops near the selected location.

const DEMO_SHOPS = [

    {
        id: 10,
        name: "Sri Lakshmi Tiffins",
        category: "Restaurant",
        address: "Main Road, Hyderabad",
        latitude: 17.3855,
        longitude: 78.4870
    },

    {
        id: 11,
        name: "Fresh Mart",
        category: "Grocery Store",
        address: "Market Street, Hyderabad",
        latitude: 17.3845,
        longitude: 78.4860
    },

    {
        id: 12,
        name: "Tech Zone Computers",
        category: "Electronics",
        address: "MG Road, Hyderabad",
        latitude: 17.3860,
        longitude: 78.4855
    },

    {
        id: 13,
        name: "Cafe Corner",
        category: "Cafe",
        address: "Central Avenue, Hyderabad",
        latitude: 17.3840,
        longitude: 78.4875
    },

    {
        id: 14,
        name: "Style Hub",
        category: "Clothing",
        address: "Shopping Street, Hyderabad",
        latitude: 17.3865,
        longitude: 78.4880
    }

];


// ======================================================
// FIND NEARBY SHOPS
// ======================================================

async function findNearbyShops() {

    const shopsDiv =
        document.getElementById("shops");

    const statusDiv =
        document.getElementById("locationStatus");

    shopsDiv.innerHTML = "";

    statusDiv.innerHTML =
        "<p>Finding nearby shops...</p>";


    // --------------------------------------------------
    // Use default demo location
    // --------------------------------------------------

    const latitude =
        DEFAULT_LOCATION.latitude;

    const longitude =
        DEFAULT_LOCATION.longitude;


    console.log("Demo Latitude:", latitude);
    console.log("Demo Longitude:", longitude);


    try {

        // --------------------------------------------------
        // Ask backend for nearby shops
        // --------------------------------------------------

        const response = await fetch(
            `/api/shops/nearby?latitude=${latitude}&longitude=${longitude}&radius=5`
        );


        if (!response.ok) {

            throw new Error(
                "Backend request failed"
            );
        }


        const shops =
            await response.json();


        console.log(
            "Backend nearby shops:",
            shops
        );


        // --------------------------------------------------
        // If backend has no shops,
        // use demo shops
        // --------------------------------------------------

        let shopsToDisplay = shops;


        if (!shops || shops.length === 0) {

            console.log(
                "No database shops found. Using demo shops."
            );

            shopsToDisplay =
                DEMO_SHOPS;
        }


        // --------------------------------------------------
        // Display status
        // --------------------------------------------------

        statusDiv.innerHTML = `
            <p>
                Showing ${shopsToDisplay.length}
                nearby shop(s) around the demo location.
            </p>
        `;


        shopsDiv.innerHTML = "";


        // --------------------------------------------------
        // Display shops
        // --------------------------------------------------

        shopsToDisplay.forEach(shop => {

            const shopElement =
                document.createElement("div");


            shopElement.className =
                "shop";


            shopElement.innerHTML = `

                <h3>
                    ${shop.name}
                </h3>

                <p>
                    <strong>Category:</strong>
                    ${shop.category || "Not specified"}
                </p>

                <p>
                    <strong>Address:</strong>
                    ${shop.address || "Not available"}
                </p>

                <p class="coordinates">
                    Location:
                    ${shop.latitude},
                    ${shop.longitude}
                </p>

                <button
                    onclick="selectShop(${shop.id})">

                    Review This Shop

                </button>

            `;


            shopsDiv.appendChild(
                shopElement
            );

        });

    }

    catch (error) {

        console.error(
            "Nearby shop error:",
            error
        );


        // --------------------------------------------------
        // If backend fails completely,
        // still show demo shops
        // --------------------------------------------------

        statusDiv.innerHTML = `
            <p>
                Using demo location and sample local businesses.
            </p>
        `;


        shopsDiv.innerHTML = "";


        DEMO_SHOPS.forEach(shop => {

            const shopElement =
                document.createElement("div");


            shopElement.className =
                "shop";


            shopElement.innerHTML = `

                <h3>
                    ${shop.name}
                </h3>

                <p>
                    <strong>Category:</strong>
                    ${shop.category}
                </p>

                <p>
                    <strong>Address:</strong>
                    ${shop.address}
                </p>

                <p class="coordinates">
                    Demo Location:
                    ${shop.latitude},
                    ${shop.longitude}
                </p>

                <button
                    onclick="selectShop(${shop.id})">

                    Review This Shop

                </button>

            `;


            shopsDiv.appendChild(
                shopElement
            );

        });

    }
}


// ======================================================
// SELECT SHOP
// ======================================================

function selectShop(shopId) {

    // Put selected shop ID into review form

    document.getElementById("shopId").value =
        shopId;


    // Scroll to review form

    document.getElementById("shopId")
        .scrollIntoView({
            behavior: "smooth",
            block: "center"
        });


    alert(
        "Shop selected. You can now write a review."
    );
}


// ======================================================
// SUBMIT REVIEW
// ======================================================

async function submitReview() {

    const shopId =
        document.getElementById("shopId").value;

    const customerId =
        document.getElementById("customerId").value;

    const rating =
        document.getElementById("rating").value;

    const comment =
        document.getElementById("comment").value;

    const result =
        document.getElementById("result");


    // --------------------------------------------------
    // Validate
    // --------------------------------------------------

    if (comment.trim() === "") {

        result.innerHTML =
            "<p>Please write a review.</p>";

        return;
    }


    if (shopId === "") {

        result.innerHTML =
            "<p>Please select a shop.</p>";

        return;
    }


    result.innerHTML =
        "<p>Submitting review and generating AI analysis...</p>";


    try {

        const response =
            await fetch("/api/reviews", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    shopId: Number(shopId),

                    customerId: Number(customerId),

                    rating: Number(rating),

                    comment: comment

                })

            });


        if (!response.ok) {

            throw new Error(
                "Failed to submit review"
            );
        }


        const data =
            await response.json();


        result.innerHTML = `

            <div class="success-box">

                <h3>
                    Review Submitted Successfully!
                </h3>

                <p>
                    <strong>Rating:</strong>
                    ${data.rating}/5
                </p>

                <p>
                    <strong>AI Analysis:</strong>
                </p>

                <div class="ai-box">
                    ${data.aiSuggestion ||
                    "No AI analysis available."}
                </div>

            </div>

        `;


        // Clear comment

        document.getElementById(
            "comment"
        ).value = "";


        // Reload reviews

        loadReviews();

    }

    catch (error) {

        console.error(error);


        result.innerHTML = `
            <p>
                Something went wrong while submitting
                the review.
            </p>
        `;
    }
}


// ======================================================
// LOAD SHOP REVIEWS
// ======================================================

async function loadReviews() {

    const shopId =
        document.getElementById("shopId").value;


    const reviewsDiv =
        document.getElementById("reviews");


    if (!shopId) {

        reviewsDiv.innerHTML =
            "<p>Please select a shop first.</p>";

        return;
    }


    reviewsDiv.innerHTML =
        "<p>Loading reviews...</p>";


    try {

        const response =
            await fetch(
                `/api/reviews/shop/${shopId}`
            );


        if (!response.ok) {

            throw new Error(
                "Failed to load reviews"
            );
        }


        const reviews =
            await response.json();


        if (reviews.length === 0) {

            reviewsDiv.innerHTML =
                "<p>No reviews found for this shop.</p>";

            return;
        }


        reviewsDiv.innerHTML = "";


        reviews.forEach(review => {

            const reviewElement =
                document.createElement("div");


            reviewElement.className =
                "review";


            reviewElement.innerHTML = `

                <p>
                    <strong>Rating:</strong>
                    ${review.rating}/5
                </p>

                <p>
                    <strong>Review:</strong>
                    ${review.comment}
                </p>

                <div class="ai-box">

                    <strong>
                        AI Suggestion:
                    </strong>

                    <br><br>

                    ${review.aiSuggestion ||
                    "No AI analysis available."}

                </div>

            `;


            reviewsDiv.appendChild(
                reviewElement
            );

        });

    }

    catch (error) {

        console.error(error);


        reviewsDiv.innerHTML =
            "<p>Unable to load reviews.</p>";
    }
}


// ======================================================
// GENERATE AI BUSINESS INSIGHTS
// ======================================================

async function loadInsights() {

    const shopId =
        document.getElementById("shopId").value;


    const insightsDiv =
        document.getElementById("insights");


    if (!shopId) {

        insightsDiv.innerHTML =
            "<p>Please select a shop first.</p>";

        return;
    }


    insightsDiv.innerHTML =
        "<p>Generating AI business insights...</p>";


    try {

        const response =
            await fetch(
                `/api/ai/shop/${shopId}/insights`
            );


        if (!response.ok) {

            throw new Error(
                "Failed to generate insights"
            );
        }


        const insights =
            await response.text();


        insightsDiv.innerHTML = `

            <div class="ai-box">

                ${insights}

            </div>

        `;

    }

    catch (error) {

        console.error(error);


        insightsDiv.innerHTML =
            "<p>Unable to generate AI insights.</p>";
    }
}