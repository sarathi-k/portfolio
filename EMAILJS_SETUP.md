# EmailJS Setup Guide

## To enable the contact form to send real emails:

### Step 1 — Create EmailJS account
Go to https://www.emailjs.com/ and sign up (free tier: 200 emails/month)

### Step 2 — Create an Email Service
1. Dashboard → Email Services → Add New Service
2. Select Gmail (or any provider)
3. Connect your email account
4. Copy the **Service ID**

### Step 3 — Create an Email Template
1. Dashboard → Email Templates → Create New Template
2. Use these template variables:
   ```
   From: {{from_name}} <{{from_email}}>
   Subject: New Portfolio Message from {{from_name}}
   Body:
   Name: {{from_name}}
   Email: {{from_email}}
   
   Message:
   {{message}}
   ```
3. Set "To Email" to: sarathi.kumar@camsbiometrics.com
4. Copy the **Template ID**

### Step 4 — Get your Public Key
1. Dashboard → Account → General → Public Key
2. Copy the **Public Key**

### Step 5 — Update .env.local
```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xxxxxxx
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xxxxxxx
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxxxxxx
```

### Restart dev server after updating .env.local
```
npm run dev
```
