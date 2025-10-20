document.addEventListener('DOMContentLoaded', function() {
    const bookingForm = document.getElementById('bookingForm');
    const successMessage = document.getElementById('successMessage');
    const successDetails = document.getElementById('successDetails');

    if (bookingForm) {
        bookingForm.addEventListener('submit', function(event) {
            event.preventDefault();
            event.stopPropagation();

            if (validateForm()) {
                const formData = getFormData();
                displaySuccess(formData);
            }

            bookingForm.classList.add('was-validated');
        });

        const eventDateInput = document.getElementById('eventDate');
        if (eventDateInput) {
            const today = new Date().toISOString().split('T')[0];
            eventDateInput.setAttribute('min', today);
        }
    }
});

function validateForm() {
    const form = document.getElementById('bookingForm');
    const eventDate = document.getElementById('eventDate');
    const packageRadios = document.querySelectorAll('input[name="package"]');
    
    let isValid = form.checkValidity();
    
    const selectedDate = new Date(eventDate.value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        eventDate.setCustomValidity('Please select a future date');
        isValid = false;
    } else {
        eventDate.setCustomValidity('');
    }
    
    let packageSelected = false;
    packageRadios.forEach(radio => {
        if (radio.checked) {
            packageSelected = true;
        }
    });
    
    if (!packageSelected) {
        isValid = false;
    }
    
    return isValid;
}

function getFormData() {
    const form = document.getElementById('bookingForm');
    const formData = new FormData(form);
    
    return {
        fullName: formData.get('fullName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        eventDate: formData.get('eventDate'),
        eventType: formData.get('eventType'),
        package: formData.get('package'),
        venue: formData.get('venue'),
        additionalInfo: formData.get('additionalInfo')
    };
}

function displaySuccess(data) {
    const form = document.getElementById('bookingForm');
    const successMessage = document.getElementById('successMessage');
    const successDetails = document.getElementById('successDetails');
    
    const eventDateFormatted = new Date(data.eventDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    successDetails.innerHTML = `
        We have received your booking request for <strong>${data.package}</strong>.<br>
        <strong>Event:</strong> ${data.eventType}<br>
        <strong>Date:</strong> ${eventDateFormatted}<br>
        <strong>Venue:</strong> ${data.venue}<br>
        <strong>Contact Email:</strong> ${data.email}
    `;
    
    form.classList.add('d-none');
    successMessage.classList.remove('d-none');
    
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function resetForm() {
    const form = document.getElementById('bookingForm');
    const successMessage = document.getElementById('successMessage');
    
    form.reset();
    form.classList.remove('was-validated');
    form.classList.remove('d-none');
    successMessage.classList.add('d-none');
    
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}
