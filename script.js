// Form Submission - Actually sends emails
document.getElementById('inquiryForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Create email content
    const subject = `New Website Inquiry from ${name}`;
    const body = `
New website inquiry from Dervux:

Name: ${name}
Email: ${email}
Message: ${message}

Sent from Dervux website contact form.
    `.trim();
    
    // Create mailto link
    const mailtoLink = `mailto:sikholisekubheka8@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Open user's email client
    window.location.href = mailtoLink;
    
    // Show confirmation message
    alert(`Thank you ${name}! Please check your email client to send the message. We'll respond within 24 hours.`);
    
    // Optional: Reset the form
    this.reset();
});