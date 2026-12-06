document.addEventListener('DOMContentLoaded', () => {
    initContactForm();
});

// contact form
function initContactForm() {
    const contactForm = document.getElementById('contactForm');

    // if theres no form stop here
    if (!contactForm) return;

    const successModalEl = document.getElementById('successMessage');
    const successModal = successModalEl ? new bootstrap.Modal(successModalEl) : null;
    const submitBtn = contactForm.querySelector('button[type="submit"]');

    // ids of the error messages
    const errorIds = ['nameError', 'emailError', 'phoneError', 'queryError', 'messageError'];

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
    }

    contactForm.addEventListener('submit', async function (e) {
        // dont send the form yet
        e.preventDefault();
        clearErrors();

        let isValid = true;

        // get the values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const queryType = document.getElementById('queryType').value;
        const message = document.getElementById('message').value.trim();

        // name
        if (!name) {
            showError('nameError', 'Name is required.');
            isValid = false;
        }

        // email
        const emailRegex = /^\S+@\S+\.\S+$/;
        if (!email) {
            showError('emailError', 'Email is required.');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            showError('emailError', 'Please enter a valid email address.');
            isValid = false;
        }

        // phone has to start with 0 and have 9 or 10 numbers
        const phoneRegex = /^0\d{8,9}$/;
        if (!phone) {
            showError('phoneError', 'Phone number is required.');
            isValid = false;
        } else if (!phoneRegex.test(phone)) {
            showError('phoneError', 'Phone must start with 0 and be 9–10 digits, with no spaces or hyphens.');
            isValid = false;
        }

        // query type
        if (!queryType) {
            showError('queryError', 'Please select a query type.');
            isValid = false;
        }

        // message
        if (!message) {
            showError('messageError', 'Message is required.');
            isValid = false;
        } else if (message.length < 10) {
            showError('messageError', 'Message must be at least 10 characters long.');
            isValid = false;
        }

        if (!isValid) return;

        // everything ok, send it to formspree
        if (submitBtn) submitBtn.disabled = true;
        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                if (successModal) successModal.show();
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