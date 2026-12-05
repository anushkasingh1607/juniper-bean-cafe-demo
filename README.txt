JUNIPER & BEAN — FICTIONAL CAFÉ PORTFOLIO DEMO

This is a fictional sample business, not a real café or paid client project.

WORKING FEATURES
- Responsive mobile navigation
- Menu category filters
- Add-to-cart, quantity changes and subtotal calculation
- WhatsApp order message: asks for the customer's name and optional note, then prepares an itemised message
- WhatsApp enquiry message from the contact form
- Empty-cart protection and basic form validation

WHATSAPP SETUP
Open script.js and find:
  const WHATSAPP_NUMBER = "";

For a real business, replace the empty string with its WhatsApp number in international format using digits only, for example country code + number with no + sign, spaces or dashes. Do not use the example number as a real contact.

While the value is blank, the demo opens WhatsApp's contact picker so you can preview the pre-filled message by choosing a contact. The fictional demo does not have a real café WhatsApp account.

IMPORTANT LIMITATIONS
- This is a front-end demonstration. WhatsApp opens with a pre-filled message; the customer must press Send.
- The site does not automatically confirm orders, check stock, calculate delivery charges, store orders, or accept payments.
- Address, phone, email, opening hours, menu and prices are placeholders.
- Photos load from Unsplash; replace with licensed/client-owned images for a real client.

PREVIEW
Open index.html in a browser. Internet is needed for remote photos and WhatsApp.

PUBLISH
Upload index.html, style.css and script.js to the root of a GitHub repository and enable GitHub Pages.
Before publishing as a live business site, replace all fictional business details, set the real WhatsApp number, and test the full order message on desktop and mobile.
