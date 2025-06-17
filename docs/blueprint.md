# **App Name**: HamroKrishiBazzar

## Core Features:

- Farmer Product Management: Mobile app for farmers to upload and manage product listings, including details like price, quantity, harvest date, and location.
- Public Product Catalog: Web portal for individual buyers to browse products without requiring login, filtering by type and region, with product cards displaying essential details.
- Direct Communication: System to enable direct communication (chat/call) between buyers and farmers for order placement and inquiries.
- Order Notifications: Notifications to alert farmers to orders and to communicate order status to buyers.
- AI Price Suggestion: AI-powered tool to generate suggested pricing based on current market trends, considering factors such as location, commodity type, and freshness.
- Multilingual Support: Use `i18n` libraries to support **Nepali (default)** and **English (optional)**. In Flutter, use `flutter_localizations`. On web, use `react-i18next`.
- Payment Gateways: Integrate **eSewa, Khalti, IMEPay**, with **cash on delivery** as fallback.
- Units & Metrics: Ensure use of local units (e.g., किलो, मन, लिटर) and support flexible quantity entry.
- Location Filters: Integrate with **Nepal-specific districts, provinces, local areas** via a selectable dropdown or auto-fill with Google Maps API.
- Offline Support: Farmers in rural areas may have poor internet — use Firebase local cache or Flutter Offline mode for queued uploads.
- Phone Verification via NTC/Ncell: Use OTP (Firebase Auth with Nepali SMS services) for reliable KYC/validation.
- Farmer Identity Validation: Require upload of **citizenship or Aadhar**, auto-check name & photo if possible
- Platform Abuse: Add reporting tool for buyers/farmers to report issues, fraud prevention logic
- Data Privacy: Use AES encryption for bank data, secure HTTPS across all endpoints
- Firebase Chat: Ideal for real-time, push notifications, scalable
- Socket.io: Use with Spring Boot WebSocket (if Firebase not preferred)
- Chat Templates: Add emoji support, offline messages, optional voice notes (later)
- Price Suggestion Engine: Based on commodity, freshness, region — use Gemini/Genkit to analyze
- Trending Product Insights: For buyers to view what’s trending by district
- Voice to Product (Future): Allow farmers to **speak in Nepali**, auto-transcribe to product details

## Style Guidelines:

- Primary color: Moderate blue (#5D9CEC), inspired by the clear skies above the fields, conveying trustworthiness and reliability.
- Background color: Light blue (#E0F2F7), a desaturated version of the primary blue, creating a calm and neutral backdrop.
- Accent color: Soft green (#8FC93A), analogous to the primary color, evoking the lushness of agriculture and growth.
- Font pairing: 'Space Grotesk' (sans-serif) for headlines, lending a modern and efficient feel, and 'Inter' (sans-serif) for body text, ensuring readability and clarity.
- Use clear and simple icons to represent product categories, locations, and other essential functionalities.
- A clean, intuitive layout prioritizing ease of navigation and information access, particularly in the farmer app for efficient product management.