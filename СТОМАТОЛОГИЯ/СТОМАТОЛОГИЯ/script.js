document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault(); 
            alert('Thank you! Your appointment request has been sent.');
            form.reset(); 
        });
    }
});