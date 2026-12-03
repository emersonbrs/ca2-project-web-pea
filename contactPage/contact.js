document.addEventListener('DOMContentLoaded', () => {
    initContactForm();
});

// ==========================================
// Contact Form Validation + Formspree submit
// ==========================================
function initContactForm() {
    const contactForm = document.getElementById('contactForm');

    // Exit early if the contact form isn't on this page
    if (!contactForm) return;

    const successMsg = document.getElementById('successMessage');
    const submitBtn = contactForm.querySelector('button[type="submit"]');

    // The error <small> elements in the HTML, one per validated field
    const errorIds = ['nameError', 'emailError', 'phoneError', 'queryError', 'messageError'];

    // Hide the success message until the form has actually been sent
    if (successMsg) successMsg.style.display = 'none';

    function showError(elementId, message) {
        const errorEl = document.getElementById(elementId);
        if (errorEl) {
            errorEl.textContent = message;
            errorEl.style.display = 'block';
        }
    }

    function clearErrors() {
        errorIds.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                el.textContent = '';
                el.style.display = 'none';
            }
        });
        if (successMsg) successMsg.style.display = 'none';
    }

    contactForm.addEventListener('submit', async function (e) {
        // Stop the browser's normal submit; we validate first
        e.preventDefault();
        clearErrors();

        let isValid = true;

        // Get form field values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const queryType = document.getElementById('queryType').value;
        const message = document.getElementById('message').value.trim();

        // Validate Name
        if (!name) {
            showError('nameError', 'Name is required.');
            isValid = false;
        }

        // Validate Email
        const emailRegex = /^\S+@\S+\.\S+$/;
        if (!email) {
            showError('emailError', 'Email is required.');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            showError('emailError', 'Please enter a valid email address.');
            isValid = false;
        }

        // Validate Phone: starts with 0, 9-10 digits total, no spaces or hyphens
        const phoneRegex = /^0\d{8,9}$/;
        if (!phone) {
            showError('phoneError', 'Phone number is required.');
            isValid = false;
        } else if (!phoneRegex.test(phone)) {
            showError('phoneError', 'Phone must start with 0 and be 9–10 digits, with no spaces or hyphens.');
            isValid = false;
        }

        // Validate Query Type
        if (!queryType) {
            showError('queryError', 'Please select a query type.');
            isValid = false;
        }

        // Validate Message length
        if (!message) {
            showError('messageError', 'Message is required.');
            isValid = false;
        } else if (message.length < 10) {
            showError('messageError', 'Message must be at least 10 characters long.');
            isValid = false;
        }

        if (!isValid) return;

        // All checks passed: send to Formspree (the form's action URL)
        if (submitBtn) submitBtn.disabled = true;
        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                if (successMsg) successMsg.style.display = 'block';
                contactForm.reset();
            } else {
                showError('messageError', 'Sorry, something went wrong sending your message. Please try again.');
            }
        } catch (err) {
            showError('messageError', 'Network error. Please check your connection and try again.');
        } finally {
            if (submitBtn) submitBtn.disabled = false;
        }
    });
}