document.addEventListener('DOMContentLoaded', () => {
    
    // ----------------------------------------------------------------------
    // 1. DATA DEFINITION (Variables, arrays/objects for packages)
    // ----------------------------------------------------------------------

    const packages = [
        { id: 'coast', destination: 'The Azure Coast, Santorini', durationDays: 7, basePrice: 15500, season: 'Summer' },
        { id: 'safari', destination: 'African Wilderness Safari, Botswana', durationDays: 10, basePrice: 22800, season: 'Winter' },
        { id: 'himalayan', destination: 'Himalayan Retreat, Bhutan', durationDays: 9, basePrice: 18900, season: 'Autumn' },
        { id: 'custom', destination: 'Custom Itinerary', durationDays: 1, basePrice: 1000, season: 'Any' }
    ];

    // ----------------------------------------------------------------------
    // 2. PACKAGES TABLE RENDERING (Packages page)
    // ----------------------------------------------------------------------

    const packagesTableBody = document.getElementById('packages-table-body');
    const packageSelect = document.getElementById('package-select');

    // Function for pricing logic (Operators & control flow)
    function calculateFinalPrice(pkg) {
        let price = pkg.basePrice;
        let multiplier = 1;

        // Seasonal multiplier (If/switch control flow for final price)
        switch (pkg.season) {
            case 'Summer':
                multiplier = 1.15; // 15% surcharge for peak season
                break;
            case 'Winter':
                multiplier = 1.05; // 5% surcharge
                break;
            default:
                multiplier = 1;
        }

        // Apply surcharge operator
        price = price * multiplier;

        // Fixed length surcharge (Example of additional operator logic)
        if (pkg.durationDays > 7) {
            price += 500; 
        }

        return Math.round(price);
    }

    if (packagesTableBody) {
        // Loops to render packages table
        packages.forEach(pkg => {
            const finalPrice = calculateFinalPrice(pkg); 

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${pkg.destination}</td>
                <td>${pkg.durationDays} Days</td>
                <td>$${pkg.basePrice.toLocaleString()}</td>
                <td>${pkg.season}</td>
                <td style="font-weight: bold; color: var(--color-secondary);">
                    $${finalPrice.toLocaleString()}
                </td>
            `;
            packagesTableBody.appendChild(row);
        });
    }

    if (packageSelect) {
        // Render options in the Booking form dropdown (Loop)
        packages.forEach(pkg => {
            const option = document.createElement('option');
            option.value = pkg.id;
            option.textContent = `${pkg.destination}`;
            packageSelect.appendChild(option);
        });
    }

    // ----------------------------------------------------------------------
    // 3. BOOKING PRICE ESTIMATOR (Booking page)
    // ----------------------------------------------------------------------

    const checkInDate = document.getElementById('check-in-date');
    const checkOutDate = document.getElementById('check-out-date');
    const guestsInput = document.getElementById('guests');
    const promoCodeInput = document.getElementById('promo-code');
    const finalPriceDisplay = document.getElementById('final-price-display');
    const bookingForm = document.querySelector('form');
    const submitBtn = document.getElementById('booking-submit-btn');

    if (bookingForm) {
        // Attach change listeners to all relevant fields
        [checkInDate, checkOutDate, guestsInput, packageSelect, promoCodeInput].forEach(field => {
            field.addEventListener('change', updatePriceEstimate);
            field.addEventListener('input', validateForm); // Validate on input
        });

        // Add form submission prevention and validation (Function for form validation)
        bookingForm.addEventListener('submit', (e) => {
            if (!bookingForm.checkValidity()) {
                e.preventDefault();
                alert("Please ensure all required fields are filled and dates are valid.");
            }
        });
        
        validateForm(); 
    }

    // Function for Form Validation and Style updates via JS
    function validateForm() {
        const isValid = bookingForm.checkValidity();
        submitBtn.disabled = !isValid; // Disable submit if any required field invalid
        submitBtn.textContent = isValid ? 'Submit Inquiry' : 'Please Fill Required Fields';
        
        // Style updates via JS (changing button opacity based on validation)
        submitBtn.style.opacity = isValid ? '1.0' : '0.6';
    }

    // Function for Price Calculation (On change of dates/package)
    function updatePriceEstimate() {
        const pkgId = packageSelect.value;
        const pkg = packages.find(p => p.id === pkgId);

        if (!pkg || !checkInDate.value || !checkOutDate.value) {
            finalPriceDisplay.textContent = '--';
            return;
        }
        
        // Date Math: nights = (checkOut - checkIn)
        const checkIn = new Date(checkInDate.value);
        const checkOut = new Date(checkOutDate.value);
        const nightsMs = checkOut - checkIn;
        const nights = nightsMs / (1000 * 60 * 60 * 24); // Convert milliseconds to days

        if (nights <= 0 || isNaN(nights)) {
            finalPriceDisplay.textContent = 'Invalid Dates';
            return;
        }

        // Calculate proportional base price based on nights
        let estimatedPrice = calculateFinalPrice(pkg) * (nights / pkg.durationDays);
        let guestsMultiplier = 1;
        
        // Guests Multiplier (>2 guests = +20%)
        const guests = parseInt(guestsInput.value);
        if (guests > 2) {
            guestsMultiplier = 1.2;
        }

        // Apply guests multiplier operator
        estimatedPrice *= guestsMultiplier;
        
        // Promo Code Switch/Case Logic
        const promoCode = promoCodeInput.value.toUpperCase();
        switch (promoCode) {
            case 'EARLYBIRD': // PromoCode switch/case
                estimatedPrice *= 0.9; // 10% off
                break;
            case 'LUXURY25':
                estimatedPrice -= 2500; // Fixed discount
                break;
            default:
                // No discount
        }

        // Show live total
        finalPriceDisplay.textContent = `$${Math.round(estimatedPrice).toLocaleString()}`;
    }


    // ----------------------------------------------------------------------
    // 4. GALLERY MODAL (Gallery page)
    // ----------------------------------------------------------------------
    
    const galleryImages = document.querySelectorAll('.gallery-grid img');
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    const closeModal = document.getElementById('closeModal');

    // Loops to attach event listener to each thumbnail
    galleryImages.forEach(img => {
        img.addEventListener('click', function() {
            // Read/modify attributes (set <img> src from data-large)
            const largeSrc = this.getAttribute('data-large');
            const altText = this.getAttribute('data-alt');
            const titleText = this.getAttribute('data-title');

            modal.style.display = "block"; // Open modal
            modalImage.src = largeSrc; // Set large image source
            modalImage.alt = altText; // Set alt attribute
            modalCaption.textContent = titleText; // Set caption
        });
    });

    // Close the modal when the user clicks on (x)
    if (closeModal) {
        closeModal.onclick = function() {
            modal.style.display = "none";
        }
    }
});