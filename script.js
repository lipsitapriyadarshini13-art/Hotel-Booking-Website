document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('hotel-booking-form');
    const checkInInput = document.getElementById('check-in');
    const checkOutInput = document.getElementById('check-out');
    const roomTypeSelect = document.getElementById('room-type');
    const adultsInput = document.getElementById('adults');
    const successOverlay = document.getElementById('success-overlay');
    const closeSuccessBtn = document.getElementById('close-success');

    // 0. multi-page Showcase Logic
    const slides = document.querySelectorAll('.bg-slide');
    const showcase = document.getElementById('showcase');
    const showcaseTitle = document.getElementById('showcase-title');
    const showcaseSubtitle = document.getElementById('showcase-subtitle');
    const bookingContainer = document.getElementById('booking-container');
    const nextBtn = document.getElementById('next-showcase');
    const prevBtn = document.getElementById('prev-showcase');
    const hotelNameInput = document.getElementById('hotel-name');
    const featuresBar = document.getElementById('features-bar');

    let currentStep = 0;
    let selectedHotel = '';

    const themes = [
        {
            title: 'Grand Horizon',
            subtitle: 'Experience the Pinnacle of Luxury',
            features: [
                { icon: 'fa-concierge-bell', text: 'Royal Concierge' },
                { icon: 'fa-utensils', text: 'Michelin Star Dining' },
                { icon: 'fa-car-side', text: 'Chauffeur Service' },
                { icon: 'fa-gem', text: 'Diamond Lounge' }
            ],
            accent: '#d4af37',
            formBg: 'rgba(0, 0, 0, 0.45)',
            inputBg: 'rgba(255, 255, 255, 0.08)'
        },
        {
            title: 'Azure Escape',
            subtitle: 'Dive into Infinite Relaxation',
            features: [
                { icon: 'fa-swimming-pool', text: 'Infinite Horizon Pool' },
                { icon: 'fa-cocktail', text: 'Skyline Terrace' },
                { icon: 'fa-spa', text: 'Hydrotherapy Spa' },
                { icon: 'fa-anchor', text: 'Private Marina' }
            ],
            accent: '#00d2ff',
            formBg: 'rgba(0, 20, 40, 0.45)',
            inputBg: 'rgba(255, 255, 255, 0.08)'
        },
        {
            title: 'Royal Sanctuary',
            subtitle: 'Elegance in Every Detail',
            features: [
                { icon: 'fa-leaf', text: 'Botanical Gardens' },
                { icon: 'fa-moon', text: 'Starlit Observatory' },
                { icon: 'fa-wine-glass-alt', text: 'Vintage Cellar' },
                { icon: 'fa-horse', text: 'Equestrian Club' }
            ],
            accent: '#ff9a76',
            formBg: 'rgba(30, 15, 5, 0.45)',
            inputBg: 'rgba(255, 255, 255, 0.08)'
        },
        {
            title: 'Sunset Paradise',
            subtitle: 'Your Dream Getaway Awaits',
            features: [
                { icon: 'fa-umbrella-beach', text: 'Signature Beach' },
                { icon: 'fa-fish', text: 'Underwater Lounge' },
                { icon: 'fa-helicopter', text: 'Island Transfers' },
                { icon: 'fa-sun', text: 'Zen Wellness' }
            ],
            accent: '#ff7f50',
            formBg: 'rgba(40, 10, 0, 0.45)',
            inputBg: 'rgba(255, 255, 255, 0.08)'
        }
    ];

    function updateStep() {
        // Show/Hide Previous button
        prevBtn.style.display = currentStep > 0 && currentStep < 4 ? 'inline-flex' : 'none';

        // Handle transitions for backgrounds
        slides.forEach((s, i) => {
            s.classList.toggle('active', i === currentStep || (currentStep === 4 && i === 3));
        });

        if (currentStep < 4) {
            // Showcase Mode
            const theme = themes[currentStep];
            selectedHotel = theme.title;

            // UI fading
            showcaseTitle.style.opacity = '0';
            showcaseSubtitle.style.opacity = '0';

            // Hide old features
            document.querySelectorAll('.feature-item').forEach(f => f.classList.remove('active'));

            setTimeout(() => {
                showcaseTitle.textContent = theme.title;
                showcaseSubtitle.textContent = theme.subtitle;

                // Update CSS Variables for color
                document.documentElement.style.setProperty('--dynamic-accent', theme.accent);

                // Update Features Bar
                featuresBar.innerHTML = theme.features.map((f, i) => `
                    <div class="feature-item" style="transition-delay: ${i * 0.1}s">
                        <i class="fas ${f.icon}"></i>
                        <span>${f.text}</span>
                    </div>
                `).join('');

                setTimeout(() => {
                    document.querySelectorAll('.feature-item').forEach(f => f.classList.add('active'));
                }, 50);

                showcaseTitle.style.opacity = '1';
                showcaseSubtitle.style.opacity = '1';

                if (currentStep === 3) {
                    nextBtn.innerHTML = 'Proceed to Booking <i class="fas fa-calendar-check"></i>';
                } else {
                    nextBtn.innerHTML = 'Explore Next <i class="fas fa-arrow-right"></i>';
                }
            }, 500);
        } else {
            // Final Booking Page
            showcase.style.opacity = '0';
            setTimeout(() => {
                showcase.style.display = 'none';
                bookingContainer.style.display = 'block';

                // Fill hotel name & add change listener
                hotelNameInput.value = selectedHotel;

                hotelNameInput.addEventListener('change', (e) => {
                    const selectedTitle = e.target.value;
                    const themeIndex = themes.findIndex(t => t.title === selectedTitle);
                    if (themeIndex !== -1) {
                        const theme = themes[themeIndex];
                        document.documentElement.style.setProperty('--dynamic-accent', theme.accent);
                        document.documentElement.style.setProperty('--dynamic-bg', theme.formBg);
                        document.documentElement.style.setProperty('--input-bg', theme.inputBg);

                        // Also update the background image to match
                        slides.forEach((s, i) => {
                            s.classList.toggle('active', i === themeIndex);
                        });
                    }
                });

                // Center the container using flex
                document.body.style.alignItems = 'center';
                document.body.style.justifyContent = 'center';

                // Set final theme (Sunset Paradise theme as base for form)
                const finalTheme = themes[3];
                document.documentElement.style.setProperty('--dynamic-accent', finalTheme.accent);
                document.documentElement.style.setProperty('--dynamic-bg', finalTheme.formBg);
                document.documentElement.style.setProperty('--input-bg', finalTheme.inputBg);
            }, 600);
        }
    }

    nextBtn.addEventListener('click', () => {
        currentStep++;
        updateStep();
    });

    prevBtn.addEventListener('click', () => {
        if (currentStep > 0) {
            currentStep--;
            updateStep();
        }
    });

    // Initial load
    updateStep();

    // Back to Gallery Logic
    const backToGalleryBtn = document.getElementById('back-to-showcase');
    backToGalleryBtn.addEventListener('click', () => {
        currentStep = 3; // Go back to the last hotel slide
        bookingContainer.style.display = 'none';
        showcase.style.display = 'flex';
        setTimeout(() => {
            showcase.style.opacity = '1';
        }, 50);

        // Reset body alignment
        document.body.style.alignItems = 'flex-start';
        document.body.style.justifyContent = 'center';

        updateStep();
    });

    // 1. Initialize Date Restrictions
    const today = new Date().toISOString().split('T')[0];
    checkInInput.setAttribute('min', today);
    checkOutInput.setAttribute('min', today);

    // 2. Dynamic Date Logic: Sync Check-out min date with Check-in selection
    checkInInput.addEventListener('change', () => {
        const checkInDate = checkInInput.value;
        if (checkInDate) {
            // Check-out must be at least the next day
            const checkOutMinDate = new Date(checkInDate);
            checkOutMinDate.setDate(checkOutMinDate.getDate() + 1);
            const minDateString = checkOutMinDate.toISOString().split('T')[0];

            checkOutInput.setAttribute('min', minDateString);

            // If current check-out is before or equal to check-in, clear it
            if (checkOutInput.value && checkOutInput.value <= checkInDate) {
                checkOutInput.value = minDateString;
            }
        }
        hideError('check-in');
    });

    checkOutInput.addEventListener('change', () => hideError('check-out'));
    roomTypeSelect.addEventListener('change', () => hideError('room-type'));
    adultsInput.addEventListener('input', () => hideError('guests'));

    // 3. Validation Logic
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        let isValid = true;

        // Validate Check-in
        if (!checkInInput.value) {
            showError('check-in', 'Please select a check-in date.');
            isValid = false;
        }

        // Validate Check-out
        if (!checkOutInput.value) {
            showError('check-out', 'Please select a check-out date.');
            isValid = false;
        } else if (checkOutInput.value <= checkInInput.value) {
            showError('check-out', 'Check-out must be after check-in.');
            isValid = false;
        }

        // Validate Room Type
        if (!roomTypeSelect.value) {
            showError('room-type', 'Please select a preferred room type.');
            isValid = false;
        }

        // Validate Guests
        if (!adultsInput.value || adultsInput.value < 1) {
            showError('guests', 'At least one adult guest is required.');
            isValid = false;
        }

        // If all valid, show success
        if (isValid) {
            showSuccess();
        }
    });

    // Helper functions
    function showError(fieldId, message) {
        const group = document.querySelector(`.form-group:has(#${fieldId})`) ||
            (fieldId === 'guests' ? adultsInput.closest('.form-group') : null);

        const errorDiv = document.getElementById(`${fieldId}-error`) ||
            (fieldId === 'guests' ? document.getElementById('guests-error') : null);

        if (group) group.classList.add('error');
        if (errorDiv) {
            errorDiv.textContent = message;
            errorDiv.style.display = 'block';
        }
    }

    function hideError(fieldId) {
        const group = document.querySelector(`.form-group:has(#${fieldId})`) ||
            (fieldId === 'guests' ? adultsInput.closest('.form-group') : null);

        const errorDiv = document.getElementById(`${fieldId}-error`) ||
            (fieldId === 'guests' ? document.getElementById('guests-error') : null);

        if (group) group.classList.remove('error');
        if (errorDiv) {
            errorDiv.style.display = 'none';
        }
    }

    function showSuccess() {
        // Set summary details
        document.getElementById('summary-hotel').textContent = hotelNameInput.value;
        document.getElementById('summary-room').textContent = roomTypeSelect.value || 'Not selected';

        successOverlay.style.display = 'flex';
        form.reset();
        // Reset min dates to today
        checkInInput.setAttribute('min', today);
        checkOutInput.setAttribute('min', today);
    }

    closeSuccessBtn.addEventListener('click', () => {
        successOverlay.style.display = 'none';
    });

    // Close overlay on outside click
    successOverlay.addEventListener('click', (e) => {
        if (e.target === successOverlay) {
            successOverlay.style.display = 'none';
        }
    });
});
