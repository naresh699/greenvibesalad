Role: Act as a Senior Full-Stack Developer and Lead UI/UX Designer.
Objective: Build a premium, end-to-end e-commerce platform for "Green Vibe Salad" based out of india.

1. Visual & UI Direction
Inspiration: Use https://www.saladdays.co/ as a benchmark for aesthetic and user flow.

Design Language: Modern, minimalist, and "organic-premium." Use a color palette of deep forest greens, crisp whites, and warm earthy tones.

Imagery: Use high-resolution Unsplash URLs for all product and hero images to ensure the site looks production-ready immediately.

2. Technical Stack & Architecture
Framework: Next.js (App Router preferred) with Tailwind CSS for styling.

Database/State: Design a schema for Users, Products, Orders, and Categories.

Environment Variables: All sensitive logic (Database URLs, Payment Keys) must be called via process.env.

3. Core Features
Storefront: A fully responsive landing page, a categorized menu (Salads, Bowls, Drinks), and a dynamic shopping cart.

Payment Integration: Build a PaymentForm component. It should function with dummy validation by default, but be architected to become fully operational once 'phonepe business or razorpay or UPI' keys are added to the .env file.

Admin Dashboard: Create a protected /admin route with:

Analytics: Visual overview of total sales and order volume.

Inventory: Full CRUD (Create, Read, Update, Delete) for the menu.

Order Management: A real-time list to update order statuses (e.g., "In Kitchen" to "Out for Delivery").

User Accounts: One pre-seeded account for testing:

User: admin@greenvibe.com / Pass: GreenVibe2026!

4. Implementation Guidelines (Developer Pro-Tips)
Structure First: Before writing code, output the full file/folder directory structure.

Modular Code: Write clean, modular components. Separate the logic for hooks, API routes, and UI components.

End-to-End: Do not leave placeholders like // code here. If content is missing, generate professional "Green Vibe" dummy copy.

Local Readiness: Ensure that once the code is provided, I can simply run npm install and npm run dev to see a fully functioning site.

Site should be responsive on mobile and desktop and PWA enabled. 
* Push notifications for order updates.
* real time chat (whatsup agent)
* Voice call agent (call button on site)
* Order status update on whatsup

User Pages (Pre-Login)
take reference from the 'https://www.saladdays.co/', for login use '9899912259 mobile number, i will paste otp' in order to test the user flow. However  don't need make any order.

User Pages (Post-Login)
Once a customer logs in, the site shifts from "browsing" to "account management."

User Dashboard: A quick snapshot of the last order, active loyalty points, and personalized "Recommended for You" salads.

Order History: A list of all past orders with a "Reorder" button (essential for food sites) and links to download invoices.

Live Order Tracking: A visual progress bar showing: Order Received → Preparing → Out for Delivery → Delivered.

Saved Addresses: A place to manage multiple delivery locations (e.g., "Home," "Office," "Gym").

Payment Methods: A secure area to manage saved cards or digital wallets (linked to your .env keys).

Profile Settings: Standard name, email, phone number, and password management.

🛠 Admin Panel Pages
The Admin side is the "engine room" of the business. It’s usually much more data-heavy.

Analytics Overview: High-level charts showing daily/monthly revenue, most popular salads, and peak ordering hours.

Order Management (The Kitchen View): * A list of "Active Orders" that need to be prepared.

Ability to change status from "Pending" to "Preparing" or "Completed."

Menu/Catalog Manager: * Add/Edit Items: Change prices, update descriptions, or swap images.

Inventory Toggle: A simple switch to mark an item as "Sold Out" so it disappears from the front-end menu.

Customer Directory: A list of all registered users, their total spend, and the ability to ban or flag accounts.

Promotions & Coupons: A page to create discount codes (e.g., FRESH20) and set their expiration dates.

Support/Inquiries: A place to view messages or complaints sent via the contact form.