//made by AI , i didn't how to do it manualy



// 1. Get all the buttons and all the cards
const filterButtons = document.querySelectorAll('.cat-btn');
const cards = document.querySelectorAll('.card');
const countDisplay = document.getElementById('property-count');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        
        // --- STEP A: Handle Button Styles ---
        // Remove the 'active' class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add 'active' class to the button we just clicked
        button.classList.add('active');

        // --- STEP B: Filtering Logic ---
        // Get the category name (e.g., "Hotels", "Villas")
        // We use .trim() to remove any extra spaces
        const selectedCategory = button.textContent.trim();
        let visibleCount = 0;

        cards.forEach(card => {
            // Find the badge text inside each card (e.g., "Hotel" or "Apartment")
            const cardCategory = card.querySelector('.badge').textContent.trim();

            if (selectedCategory === "All" || selectedCategory.includes(cardCategory)) {
                // Show the card
                card.style.display = "block";
                visibleCount++;
            } else {
                // Hide the card
                card.style.display = "none";
            }
        });

        // --- STEP C: Update the Count ---
        countDisplay.innerText = visibleCount;
    });
});