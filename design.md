

---

# Landing Page Design System Breakdown

## 1. Overall Layout Structure

The page follows a **typical SaaS conversion layout**.

```
Navbar
Hero Section
Product Screenshot
Social Proof (logos)
Features Grid
Benefits Grid
Pricing
Testimonials
FAQ
Blog
Final CTA
Footer
```

Design philosophy:

* **Minimal UI**
* **Large whitespace**
* **Rounded UI cards**
* **Soft gradients**
* **Single dominant accent color**
* **Card-based sections**

The layout width is **~1200–1280px container** centered.

Spacing between major sections: **100–140px vertical**.

---

# 2. Color System

### Primary Brand Color

```
Orange: #FF6A00
```

Used for:

* Buttons
* Highlights in headings
* Icons
* CTA hover states

---

### Secondary Gradient Colors

Hero and card borders use a **teal/orange gradient glow**

```
Teal: #39C8B5
Orange: #FF6A00
Light orange: #FFB47B
```

Gradient example:

```
linear-gradient(90deg, #39C8B5, #FF6A00)
```

---

### Neutral Palette

```
Background: #F7F7F7
Text Primary: #111111
Text Secondary: #6B6B6B
Card Background: #FFFFFF
Border: #EAEAEA
```

---

# 3. Typography System

### Font Family

Most likely:

```
Inter
```

or

```
Satoshi / Plus Jakarta Sans
```

Common modern SaaS fonts.

---

### Heading Styles

#### H1 (Hero)

```
font-size: 64px
line-height: 1.1
font-weight: 700
```

Example (from hero):

> Your Essential **CRM** for Business Growth 

Highlighted words use **accent color**.

---

#### H2 (Section headings)

```
font-size: 42px
font-weight: 600
```

Example:

> Our Flexible Pricing Plans 

---

#### H3 (Cards)

```
font-size: 22px
font-weight: 600
```

---

#### Body Text

```
font-size: 16px
line-height: 1.6
color: #6B6B6B
```

---

# 4. Navbar Design

### Layout

```
Logo | Navigation Links | CTA Button
```

Navigation:

```
Home
About
Pages
Blog
Contact
```

CTA button:

```
Get Started →
```

Visible in the header across pages. 

---

### Navbar Specs

Height:

```
72px
```

Spacing:

```
Left padding: 24px
Right padding: 24px
```

Logo:

```
icon + text
```

Icon style: lightning bolt.

---

### CTA Button

Rounded pill button.

```
padding: 14px 26px
border-radius: 999px
background: #FF6A00
color: white
```

Hover:

```
background: #ff7f24
```

---

# 5. Hero Section

This is the **core visual component**.

---

## Hero Layout

Centered content:

```
Tagline
H1
Description
CTA Button
Product Screenshot
```

Spacing:

```
top padding: 120px
bottom padding: 100px
```

---

### Tag Badge

Example:

```
New
Your Friendly CRM Buddy
```

Design:

```
background: #FFF3E6
color: #FF6A00
padding: 6px 14px
border-radius: 999px
font-size: 12px
```

---

### Headline

```
Your Essential CRM for Business Growth
```

The word **CRM** is colored orange.

---

### Hero Description

```
Keep track of your leads, automate your sales,
and strengthen your customer connections
– all from one easy-to-use dashboard.
```

Centered paragraph.

Max width:

```
560px
```

---

### Primary CTA

```
Start Free Trial →
```

Button size:

```
padding: 16px 30px
font-size: 16px
border-radius: 999px
```

---

# 6. Product Screenshot Section

This is the **dashboard mockup**.

Visible on **page 1** of the PDF. 

---

## Design Pattern

The screenshot sits inside a **glass card with gradient glow**.

Structure:

```
Gradient background glow
↓
Rounded card
↓
Dashboard image
```

---

### Glow Layer

Large blurred gradient:

```
background: radial-gradient(circle, teal, orange)
filter: blur(80px)
opacity: 0.4
```

Position:

```
absolute
z-index: -1
```

---

### Card

```
border-radius: 24px
box-shadow: 0 20px 60px rgba(0,0,0,0.08)
padding: 16px
background: white
```

---

# 7. Social Proof Section

Text:

```
Trusted by Growing Teams Worldwide
```

Below the hero screenshot. 

---

## Layout

Grid:

```
5 logos horizontally
```

Spacing:

```
gap: 32px
```

Logo style:

```
opacity: 0.6
grayscale
```

Hover:

```
opacity: 1
```

---

# 8. Features Section

Title:

```
Everything You Need to Close More Deals
```

Appears on page 2. 

---

## Layout

Grid:

```
2 columns
2 rows
```

Total:

```
4 feature cards
```

---

### Feature Card

Structure:

```
Icon
Title
Description
UI illustration
```

Example cards:

* Lead Management
* Seamless Integration
* Real-Time AI Collaboration
* Real-Time Analytics

---

### Card Styling

```
background: white
border-radius: 20px
padding: 32px
border: 1px solid #F0F0F0
```

Gradient border glow effect.

---

### Icons

Small orange icons inside a rounded square.

```
width: 48px
height: 48px
background: #FFF2E7
border-radius: 12px
```

---

# 9. Benefits Section

Page 3 section. 

Cards:

```
Automated workflows
Track leads
Sales insights
Modern efficiency
```

---

## Layout

```
2 x 2 grid
```

Cards are simpler than features.

---

### Card Styling

```
padding: 28px
border-radius: 16px
background: white
border: 1px solid #eee
```

Icon at top.

---

# 10. Pricing Section

Heading:

```
Our Flexible Pricing Plans
```

Shown on page 3. 

---

## Layout

Two pricing cards.

```
Basic
Pro
```

---

### Pricing Card

Structure:

```
Plan badge
Plan name
Description
Price
CTA
Feature list
```

Example price:

```
$35/month
$50/month
```

---

### Card Styling

```
padding: 36px
border-radius: 20px
background: white
border: 1px solid #eee
```

Pro plan:

```
gradient border highlight
```

---

# 11. Testimonials

Heading:

```
What our customers are saying
```

Seen on page 4. 

---

## Layout

Grid:

```
3 columns
```

Each testimonial card:

```
avatar
name
title
quote
```

---

### Card Style

```
padding: 24px
border-radius: 16px
background: white
box-shadow: 0 10px 30px rgba(0,0,0,0.05)
```

---

# 12. FAQ Section

Accordion layout.

Example question:

```
What is Zyforia CRM?
```

Shown on page 4. 

---

### Accordion Design

```
border-radius: 12px
padding: 18px
border: 1px solid #eee
```

Right side icon:

```
chevron
```

Expands vertically.

---

# 13. Blog Section

Heading:

```
Stay Updated with CRM Insights
```

Page 5. 

---

## Layout

```
2 column blog cards
```

Each card:

```
image
title
description
read time
arrow icon
```

---

### Card Style

```
border-radius: 16px
overflow: hidden
background: white
box-shadow: 0 12px 30px rgba(0,0,0,0.05)
```

---

# 14. Final CTA Section

Appears near bottom. 

Headline:

```
Ready to Boost Your Sales?
```

---

### Background

Large **gradient background blob**.

```
teal → orange gradient
```

CTA button:

```
Start Free Trial
```

---

# 15. Footer

Large dark footer.

Visible on page 7. 

---

## Layout

```
4 columns
```

Columns:

```
Company
Other
Utility Pages
Brand Info
```

---

### Footer Colors

```
background: #0B0B0B
text: #BFBFBF
```

Large faded text watermark:

```
Zyforia
```

---

# 16. Micro-Interactions

Important for cloning the feel.

### Buttons

Hover:

```
scale(1.03)
box-shadow increase
```

---

### Cards

Hover:

```
translateY(-4px)
shadow increase
```

---

### FAQ

Accordion expand animation.

```
height transition
```

---

# 17. Responsive Breakpoints

Desktop

```
>1200px
```

Tablet

```
768–1200px
```

Mobile

```
<768px
```

Changes:

```
grid → single column
navbar → hamburger
hero font size reduces
```

---

# 18. Tech Stack for Cloning

If you want a **pixel-perfect clone quickly**:

Frontend:

```
Next.js
TailwindCSS
Framer Motion
```

UI libraries:

```
Radix UI (accordion)
Lucide icons
```

Charts (for demo dashboard):

```
Recharts
```

---

# 19. Component Map

You will build roughly:

```
Navbar.tsx
Hero.tsx
DashboardPreview.tsx
LogoStrip.tsx
Features.tsx
Benefits.tsx
Pricing.tsx
Testimonials.tsx
FAQ.tsx
BlogSection.tsx
CTASection.tsx
Footer.tsx
```

---

# 20. Key Design Patterns Used

This template relies on:

1. **Large typography**
2. **Gradient glow backgrounds**
3. **Rounded UI**
4. **Card-based layout**
5. **Strong CTA hierarchy**
6. **Whitespace-heavy layout**

---

If you want, I can also give you:

* **A pixel-perfect Tailwind component blueprint**
* **Full React component code for this landing page**
* **Exact spacing + Tailwind classes to replicate it in 1–2 hours**.
