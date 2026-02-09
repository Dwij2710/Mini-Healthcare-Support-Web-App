// Healthcare Support App - JavaScript

// Form Submission Handler
document.getElementById('supportForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        supportType: document.getElementById('supportType').value,
        urgency: document.getElementById('urgency').value,
        message: document.getElementById('message').value,
        consent: document.getElementById('consent').checked
    };
    
    // Generate confirmation number
    const confirmationNumber = 'HS-' + Date.now().toString().slice(-8);
    
    // Simulate form submission
    console.log('Form submitted:', formData);
    
    // Show success message
    document.getElementById('confirmationNumber').textContent = confirmationNumber;
    document.getElementById('formSuccess').style.display = 'flex';
    
    // Reset form
    this.reset();
    
    // Scroll to success message
    document.getElementById('formSuccess').scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Auto-generate email summary (simulated)
    generateEmailSummary(formData, confirmationNumber);
});

// AI Chatbot Functionality
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const sendButton = document.getElementById('sendMessage');
const clearButton = document.getElementById('clearChat');
const quickButtons = document.querySelectorAll('.quick-btn');

// FAQ Database for AI responses
const faqDatabase = {
    "office hours": {
        answer: "Our office hours are:\n• Monday - Friday: 8:00 AM - 6:00 PM\n• Saturday: 9:00 AM - 2:00 PM\n• Sunday: Closed\n\nFor after-hours emergencies, please call our 24/7 hotline or visit the nearest emergency room.",
        keywords: ["hours", "open", "time", "schedule", "when"]
    },
    "appointment": {
        answer: "To schedule an appointment:\n1. Call us at (555) 123-4567\n2. Use our online portal at www.healthcaresupport.com/appointments\n3. Use our mobile app\n\nNew patients: Please have your insurance information ready.\nExisting patients: You can view and manage your appointments through your patient portal.",
        keywords: ["appointment", "schedule", "book", "visit", "see doctor"]
    },
    "insurance": {
        answer: "We accept most major insurance plans including:\n• Blue Cross Blue Shield\n• Aetna\n• UnitedHealthcare\n• Cigna\n• Medicare & Medicaid\n\nFor specific plan verification, please call our billing department at (555) 123-4568 or check your insurance provider's website.",
        keywords: ["insurance", "coverage", "accept", "payment", "billing"]
    },
    "prescription": {
        answer: "To request a prescription refill:\n1. Call our pharmacy line at (555) 123-4569\n2. Submit a request through your patient portal\n3. Ask your pharmacy to contact us directly\n\nPlease allow 24-48 hours for processing. For urgent needs, please call and speak with a nurse.",
        keywords: ["prescription", "refill", "medication", "medicine", "drug"]
    },
    "location": {
        answer: "Our main location:\n📍 123 Healthcare Avenue, Medical District, NY 10001\n\nWe also have satellite clinics:\n• Downtown Clinic: 456 Main Street\n• Westside Clinic: 789 West Boulevard\n\nAll locations offer free parking and are wheelchair accessible.",
        keywords: ["location", "address", "where", "directions", "parking"]
    },
    "emergency": {
        answer: "⚠️ FOR MEDICAL EMERGENCIES:\n• Call 911 immediately\n• Visit your nearest emergency room\n• Call our 24/7 emergency line: (555) 911-HELP\n\nIf you're experiencing chest pain, difficulty breathing, severe bleeding, or signs of stroke, seek emergency care immediately.",
        keywords: ["emergency", "urgent", "911", "help", "crisis"]
    },
    "billing": {
        answer: "For billing questions:\n• Call our billing department: (555) 123-4568\n• Email: billing@healthcaresupport.com\n• Office hours: Monday-Friday, 9 AM - 5 PM\n\nYou can view and pay bills online through your patient portal. We offer payment plans for qualifying patients.",
        keywords: ["bill", "billing", "payment", "cost", "charge", "invoice"]
    },
    "records": {
        answer: "To request medical records:\n1. Submit a written request (in-person, mail, or fax)\n2. Complete our online records request form\n3. Call our medical records department: (555) 123-4570\n\nYou'll need to provide:\n• Photo ID\n• Signed authorization form\n• Specific records needed\n\nProcessing time: 5-7 business days",
        keywords: ["records", "medical records", "documents", "history", "test results"]
    }
};

// Send message function
function sendMessage() {
    const message = chatInput.value.trim();
    if (message === '') return;
    
    // Add user message
    addMessage(message, 'user');
    chatInput.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Generate AI response (simulate delay)
    setTimeout(() => {
        removeTypingIndicator();
        const response = generateAIResponse(message);
        addMessage(response, 'bot');
    }, 1000 + Math.random() * 1000);
}

// Add message to chat
function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    
    if (sender === 'bot') {
        avatar.innerHTML = `
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="16" fill="#4F46E5"/>
                <path d="M16 8V24M8 16H24" stroke="white" stroke-width="2" stroke-linecap="round"/>
            </svg>
        `;
    } else {
        avatar.innerHTML = `
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="16" fill="#6B7280"/>
                <path d="M16 14C17.6569 14 19 12.6569 19 11C19 9.34315 17.6569 8 16 8C14.3431 8 13 9.34315 13 11C13 12.6569 14.3431 14 16 14Z" fill="white"/>
                <path d="M23 24C23 20.134 19.866 17 16 17C12.134 17 9 20.134 9 24H23Z" fill="white"/>
            </svg>
        `;
    }
    
    const content = document.createElement('div');
    content.className = 'message-content';
    content.innerHTML = formatMessage(text);
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Format message (convert newlines to <br> and bullets to lists)
function formatMessage(text) {
    return text
        .replace(/\n•/g, '<br>•')
        .replace(/\n\d+\./g, '<br>$&')
        .replace(/\n/g, '<br>');
}

// Show typing indicator
function showTypingIndicator() {
    const indicator = document.createElement('div');
    indicator.className = 'message bot-message';
    indicator.id = 'typingIndicator';
    indicator.innerHTML = `
        <div class="message-avatar">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="16" fill="#4F46E5"/>
                <path d="M16 8V24M8 16H24" stroke="white" stroke-width="2" stroke-linecap="round"/>
            </svg>
        </div>
        <div class="message-content">
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    chatMessages.appendChild(indicator);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Remove typing indicator
function removeTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) {
        indicator.remove();
    }
}

// Generate AI response based on keywords
function generateAIResponse(userMessage) {
    const messageLower = userMessage.toLowerCase();
    
    // Check for greetings
    if (/^(hi|hello|hey|good morning|good afternoon|good evening)/.test(messageLower)) {
        return "Hello! How can I assist you with your healthcare needs today?";
    }
    
    // Check for thanks
    if (/thank/i.test(messageLower)) {
        return "You're welcome! If you have any other questions, feel free to ask. Is there anything else I can help you with?";
    }
    
    // Search FAQ database
    let bestMatch = null;
    let highestScore = 0;
    
    for (const [category, data] of Object.entries(faqDatabase)) {
        let score = 0;
        data.keywords.forEach(keyword => {
            if (messageLower.includes(keyword)) {
                score += keyword.length;
            }
        });
        
        if (score > highestScore) {
            highestScore = score;
            bestMatch = data.answer;
        }
    }
    
    if (bestMatch) {
        return bestMatch;
    }
    
    // Default response
    return `I understand you're asking about "${userMessage}". While I don't have specific information about that, I can help you with:

• Office hours and locations
• Appointment scheduling
• Insurance and billing questions
• Prescription refills
• Medical records requests

Would you like to know more about any of these topics? Or you can submit a detailed request using our support form above, and our team will get back to you within 24 hours.`;
}

// Event listeners
sendButton.addEventListener('click', sendMessage);

chatInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Quick question buttons
quickButtons.forEach(button => {
    button.addEventListener('click', function() {
        const question = this.getAttribute('data-question');
        chatInput.value = question;
        sendMessage();
    });
});

// Clear chat
clearButton.addEventListener('click', function() {
    // Keep only the initial bot message
    const messages = chatMessages.querySelectorAll('.message');
    messages.forEach((msg, index) => {
        if (index > 0) msg.remove();
    });
});

// Email summary generation (simulation)
function generateEmailSummary(formData, confirmationNumber) {
    const summary = `
========================================
PATIENT SUPPORT REQUEST SUMMARY
========================================

Confirmation Number: ${confirmationNumber}
Submission Date: ${new Date().toLocaleString()}

PATIENT INFORMATION:
-------------------
Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Phone: ${formData.phone || 'Not provided'}

REQUEST DETAILS:
---------------
Support Type: ${formData.supportType}
Urgency Level: ${formData.urgency}

Message:
${formData.message}

NEXT STEPS:
----------
${getNextSteps(formData.urgency)}

Thank you for contacting HealthCare Support!
Our team will review your request and respond accordingly.

For immediate assistance, please call: (555) 123-4567
========================================
    `;
    
    console.log(summary);
    return summary;
}

// Get next steps based on urgency
function getNextSteps(urgency) {
    const steps = {
        'urgent': '• A team member will contact you within 2-4 hours\n• For life-threatening emergencies, please call 911',
        'high': '• We will respond within 24 hours\n• Check your email for updates',
        'medium': '• Expect a response within 3-5 business days\n• You can check your request status in the patient portal',
        'low': '• We will respond within 5-7 business days\n• Thank you for your patience'
    };
    return steps[urgency] || steps['medium'];
}

// Smooth scroll for navigation
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Log app initialization
console.log('HealthCare Support App initialized successfully!');
console.log('Features: Patient Support Form, AI FAQ Chatbot, Auto-response Generation');
