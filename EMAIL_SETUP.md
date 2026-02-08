# Email Setup for Fleetsmerica Website

## Current Setup (Mailto Method)

The contact form currently uses the **mailto method** which:
- Opens the user's email client (Gmail, Outlook, Apple Mail, etc.)
- Pre-fills all form data in the email
- Sends directly to: **irzihasanlaptop@gmail.com**

### How it works:
1. User fills out the form
2. Clicks "Request Call Time"
3. Their email app opens with all details pre-filled
4. User just needs to hit "Send"

### Pros:
- ✅ No backend server needed
- ✅ No external service required
- ✅ Free forever
- ✅ Works immediately

### Cons:
- ⚠️ Requires user to have an email client installed
- ⚠️ User must manually click send in their email app

---

## Alternative: EmailJS Setup (More Professional)

For a seamless experience without opening the user's email client, use **EmailJS**:

### Step 1: Sign up at EmailJS
1. Go to https://www.emailjs.com/
2. Create a free account
3. Verify your email

### Step 2: Create an Email Service
1. Go to "Email Services" in dashboard
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the connection steps
5. Copy the **Service ID** (e.g., `service_abc123`)

### Step 3: Create an Email Template
1. Go to "Email Templates" in dashboard
2. Click "Create New Template"
3. Design your email template with these variables:
   - `{{from_name}}` - Sender's name
   - `{{from_email}}` - Sender's email
   - `{{phone}}` - Phone number
   - `{{fleet_size}}` - Fleet size
   - `{{message}}` - Their message
4. Set recipient to: `irzihasanlaptop@gmail.com`
5. Copy the **Template ID** (e.g., `template_xyz789`)

### Step 4: Get Public Key
1. Go to "Account" → "General"
2. Copy your **Public Key**

### Step 5: Update Contact.jsx

Replace the handleSubmit function in `src/pages/Contact.jsx`:

```javascript
import emailjs from '@emailjs/browser';

const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);

  try {
    await emailjs.send(
      'YOUR_SERVICE_ID',     // Replace with your Service ID
      'YOUR_TEMPLATE_ID',    // Replace with your Template ID
      {
        from_name: `${formData.firstName} ${formData.lastName}`,
        from_email: formData.email,
        phone: formData.phone,
        fleet_size: formData.fleetSize,
        message: formData.goals,
        to_email: 'irzihasanlaptop@gmail.com',
      },
      'YOUR_PUBLIC_KEY'      // Replace with your Public Key
    );

    setIsSent(true);
    setTimeout(() => {
      navigate("/thank-you");
    }, 1500);
  } catch (error) {
    console.error("Email failed:", error);
    // Fallback to mailto
    sendAllDataViaEmail();
  } finally {
    setIsSubmitting(false);
  }
};
```

### Step 6: Install EmailJS (if not already installed)
```bash
npm install @emailjs/browser
```

---

## Alternative: Formspree Setup (Easiest)

Even simpler than EmailJS:

### Step 1: Sign up at Formspree
1. Go to https://formspree.io/
2. Create a free account

### Step 2: Create a Form
1. Click "New Project"
2. Create a new form
3. Copy the form endpoint (e.g., `https://formspree.io/f/YOUR_FORM_ID`)

### Step 3: Update Contact.jsx

```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);

  try {
    const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        fleetSize: formData.fleetSize,
        goals: formData.goals,
        _subject: `New Fleet Inquiry from ${formData.firstName} ${formData.lastName}`,
        _replyto: formData.email
      })
    });

    if (response.ok) {
      setIsSent(true);
      setTimeout(() => navigate("/thank-you"), 1500);
    }
  } catch (error) {
    sendAllDataViaEmail();
  } finally {
    setIsSubmitting(false);
  }
};
```

---

## Testing

To test the email functionality:

1. Fill out the contact form
2. Submit the form
3. Check if your email client opens with pre-filled data
4. Send the email
5. Verify it arrives at irzihasanlaptop@gmail.com

---

## Need Help?

If you need assistance setting up EmailJS or Formspree:
- EmailJS Docs: https://www.emailjs.com/docs/
- Formspree Docs: https://formspree.io/docs/
