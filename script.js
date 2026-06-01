document.addEventListener("DOMContentLoaded", () => {
    const ship = document.querySelector(".ship-icon");
    const islands = document.querySelectorAll(".island");

    // Maps each island's data-region attribute to its target HTML file
    const destinationUrls = {
        "south-asia": "south-asia.html",
        "east-asia": "east-asia.html",
        "east-africa": "east-africa.html",
        "nw-south-america": "south-america.html"
    };

    islands.forEach(island => {
        island.addEventListener("click", function(e) {
            e.preventDefault();

            const regionKey = this.getAttribute("data-region");
            const destinationUrl = destinationUrls[regionKey];

            // If the targeted page doesn't exist yet, do nothing
            if (!destinationUrl) return;

            const shipRect = ship.getBoundingClientRect();
            const islandRect = this.getBoundingClientRect();

            // Calculate exact relative pixel distances required for a direct line
            const deltaX = (islandRect.left + islandRect.width / 2) - (shipRect.left + shipRect.width / 2);
            const deltaY = (islandRect.top + islandRect.height / 2) - (shipRect.top + shipRect.height / 2);

            // Execute Anime.js direct coordinate translation
            anime({
                targets: ship,
                translateX: deltaX,
                translateY: deltaY,
                rotate: deltaX < 0 ? -15 : 15, /* Slight dynamic tilt based on direction */
                duration: 2000,               /* Set to 2 seconds for a steadier, slower speed */
                easing: 'easeInOutQuad',
                complete: function() {
                    // Navigate to destination view immediately following arrival
                    window.location.href = destinationUrl;
                }
            });
        });
    });
});