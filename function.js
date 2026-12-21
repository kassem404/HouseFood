(function () {
    'use strict';

    // ----- Card loading feedback -----
    const LOAD_DURATION = 2000; // ms

    document.querySelectorAll('.card').forEach((card) => {
        card.addEventListener('click', (event) => {
            // Stop the href="#" jump-to-top
            event.preventDefault();

            if (card.classList.contains('is-loading')) return;

            // Inject the loader markup once per card
            if (!card.querySelector('.card-loader')) {
                const loader = document.createElement('span');
                loader.className = 'card-loader';
                loader.setAttribute('aria-hidden', 'true');
                loader.innerHTML = `
                    <span class="loader-pot">
                        <span class="loader-steam"></span>
                        <span class="loader-steam"></span>
                        <span class="loader-steam"></span>
                        <span class="loader-lid"></span>
                        <span class="loader-body"></span>
                    </span>
                    <span class="loader-text">Cooking…</span>
                `;
                card.appendChild(loader);
            }

            card.classList.add('is-loading');
            card.setAttribute('aria-busy', 'true');

            setTimeout(() => {
                card.classList.remove('is-loading');
                card.removeAttribute('aria-busy');
            }, LOAD_DURATION);
        });
    });

    // ----- Contact form validation -----
    const form = document.getElementById('contact-form');
    if (!form) return;

    const successMessage = document.getElementById('form-success');

    // Validation rules per field id
    const validators = {
        'feedback-type': (v) => v !== '' || 'Please choose a feedback type.',
        'name': (v) => v.trim() !== '' || 'Please enter your name.',
        'email': (v) =>
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Please enter a valid email address.',
        'phone': (v) =>
            /^[+\d][\d\s().-]{5,}$/.test(v.trim()) || 'Please enter a valid phone number.',
        'message': (v) =>
            v.trim().length >= 10 || 'Message must be at least 10 characters.'
    };

    function validateField(field) {
        const rule = validators[field.id];
        if (!rule) return true;

        const result = rule(field.value);
        const isValid = result === true;
        const errorElement = document.getElementById(field.id + '-error');

        field.setAttribute('aria-invalid', isValid ? 'false' : 'true');

        if (errorElement) {
            errorElement.textContent = isValid ? '' : result;
            errorElement.classList.toggle('visible', !isValid);
        }

        return isValid;
    }

    // Validate as the user leaves each field
    Object.keys(validators).forEach((id) => {
        const field = document.getElementById(id);
        if (!field) return;

        field.addEventListener('blur', () => validateField(field));

        // Clear error as soon as the input becomes valid while typing
        field.addEventListener('input', () => {
            if (field.getAttribute('aria-invalid') === 'true') {
                validateField(field);
            }
        });
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        successMessage.hidden = true;

        const fields = Object.keys(validators)
            .map((id) => document.getElementById(id))
            .filter(Boolean);

        const allValid = fields.map(validateField).every(Boolean);

        if (!allValid) {
            // Focus the first invalid field
            const firstInvalid = fields.find(
                (f) => f.getAttribute('aria-invalid') === 'true'
            );
            if (firstInvalid) firstInvalid.focus();
            return;
        }

        // Simulate submission (replace with a fetch() to your backend)
        form.reset();
        fields.forEach((f) => f.setAttribute('aria-invalid', 'false'));
        successMessage.hidden = false;
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
})();
