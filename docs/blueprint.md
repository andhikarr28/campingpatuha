# **App Name**: Camping Patuha

## Core Features:

- Authentication: Firebase Authentication for admin login with role-based access (Admin Store, Admin Marketplace).
- Product Management: Admin Store: CRUD operations for product data (name, code, price, stock, minimum stock).
- Supplier Management: Admin Store: CRUD operations for supplier data (name, address, phone).
- Sales Tracking: Record sales transactions (offline and marketplace) with automatic stock reduction. Enforce checks to prevent overselling.
- Purchase Tracking: Record purchase transactions to increase stock levels with associated supplier information.
- Reporting and Analytics: Generate sales and purchase reports (daily/monthly) with data filtering, leveraging Firestore data aggregation, plus low-stock alerts based on minimum stock levels, sent periodically to all roles.
- Stock Suggestion Tool: Suggest optimal reorder quantities using historical sales data as one tool among other factors.

## Style Guidelines:

- Primary color: Forest green (#4CAF50) evoking nature and camping.
- Background color: Light beige (#F5F5DC), providing a neutral, earthy backdrop.
- Accent color: Burnt orange (#FF7043) for call-to-action elements, symbolizing warmth and energy.
- Body and headline font: 'PT Sans', a humanist sans-serif that combines a modern look and a little warmth or personality, is suitable for both headlines and body text
- Use icons related to camping equipment and sales: tents, backpacks, carts, etc. Use distinct icons to represent stock levels (normal, low).
- Role-based menu visibility, dashboard with clear stock indicators and quick access to key features.
- Subtle transitions and loading animations to improve user experience.