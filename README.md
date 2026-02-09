# Healthcare Support Web App

A simple, modern web application for healthcare patient support with AI-powered FAQ chatbot functionality.

## Features

### 1. Patient Support Form
- Comprehensive form for submitting support requests
- Fields include:
  - Patient information (name, email, phone)
  - Support type selection
  - Urgency level indicator
  - Detailed message input
  - HIPAA consent checkbox
- Auto-generated confirmation number
- Success message with request details
- Auto-response email summary generation

### 2. AI-Powered FAQ Chatbot
- Intelligent keyword-based response system
- Pre-built FAQ database covering:
  - Office hours and locations
  - Appointment scheduling
  - Insurance information
  - Prescription refills
  - Billing questions
  - Medical records requests
  - Emergency procedures
- Quick question buttons for common inquiries
- Typing indicator for better user experience
- Chat history with clear option
- Natural conversation flow

### 3. AI/Automation Features
- **Keyword Recognition**: AI analyzes user questions and matches them to the most relevant FAQ
- **Auto-Response Generation**: Automatically generates email summaries when forms are submitted
- **Smart Routing**: Urgency-based next steps are automatically determined
- **Contextual Responses**: Chatbot provides context-aware answers based on user input

## Files Included

1. **healthcare-app.html** - Main HTML structure
2. **styles.css** - Complete styling and responsive design
3. **script.js** - JavaScript functionality including form handling and AI chatbot
4. **README.md** - This documentation file

## How to Use

### Installation
1. Download all files to the same folder on your computer
2. Make sure all four files are in the same directory:
   - healthcare-app.html
   - styles.css
   - script.js
   - README.md

### Running the App
1. Double-click on `healthcare-app.html` to open it in your web browser
2. OR right-click → "Open with" → Choose your preferred browser

### Using the Patient Support Form
1. Scroll to the "Patient Support Request" section or click "Support Form" in navigation
2. Fill out all required fields (marked with *)
3. Select your support type and urgency level
4. Write a detailed description of your request
5. Check the HIPAA consent checkbox
6. Click "Submit Request"
7. You'll receive a confirmation number and success message

### Using the AI Chatbot
1. Scroll to the "AI Health Assistant" section or click "AI Assistant" in navigation
2. Either:
   - Click one of the quick question buttons, OR
   - Type your question in the input field
3. Press Enter or click the send button
4. The AI will respond with relevant information
5. Continue the conversation as needed
6. Click "Clear Chat" to start a new conversation

## Customization

### Updating FAQ Responses
Edit the `faqDatabase` object in `script.js` to add or modify responses:

```javascript
"your_topic": {
    answer: "Your detailed answer here",
    keywords: ["keyword1", "keyword2", "keyword3"]
}
```

### Changing Colors
Modify CSS variables in `styles.css`:

```css
:root {
    --primary-color: #4F46E5;  /* Main brand color */
    --secondary-color: #10B981; /* Success/accent color */
    /* ... other colors ... */
}
```

### Adding Form Fields
1. Add the HTML input in `healthcare-app.html`
2. Update the form submission handler in `script.js`
3. Add styling in `styles.css` if needed

## Technical Details

### Technologies Used
- HTML5
- CSS3 (with CSS Grid and Flexbox)
- Vanilla JavaScript (ES6+)
- No external dependencies or frameworks required

### Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

### Responsive Design
- Fully responsive layout
- Mobile-friendly interface
- Adapts to all screen sizes

## Future Enhancements (Concept Ideas)

1. **Backend Integration**: Connect to a real database and email service
2. **Natural Language Processing**: Implement true AI/ML for better chatbot responses
3. **User Authentication**: Add patient portal login
4. **Appointment Scheduling**: Direct booking system
5. **File Upload**: Allow medical document uploads
6. **SMS Notifications**: Send text updates on request status
7. **Multi-language Support**: Translate interface to multiple languages
8. **Video Chat**: Integrate telehealth capabilities

## Notes

- This is a **frontend prototype** - no actual data is stored or sent
- Form submissions are logged to browser console (open DevTools to see)
- Chatbot responses are pre-programmed based on keywords
- All functionality runs client-side in the browser
- No server or database required

## Support

For questions or issues:
- Check the browser console for error messages
- Ensure all files are in the same directory
- Make sure you're using a modern web browser
- Clear browser cache if experiencing issues

## License

This is a concept/educational project. Feel free to use and modify for your needs.

---

**Version**: 1.0  
**Last Updated**: 2024  
**Created for**: Healthcare Support Application Concept
