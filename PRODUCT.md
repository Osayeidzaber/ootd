# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary audience:** Dhaka and nationwide Bangladesh Gen-Z and young adult shoppers discovering curated international streetwear and tailored pieces via the `@ootd.cross_borders` Instagram bio link.
- **Situation & job:** Browsing active preorder drops on mobile or desktop, checking garment specs and sizing, and placing preorder requests directly through the website without having to manually piece together order messages from Instagram posts.

## Product Purpose

- **What it does:** Serves as the official web storefront and preorder catalog for **OOTD Cross Borders** (`Outfit Of The Day 🇧🇩`), showcasing curated cross-border trousers, embroidered raw denim, outerwear, Chelsea boots, and accessories in BDT (`৳`).
- **Why it exists:** Turns an Instagram-first preorder boutique into a structured, browsable web store where shoppers can filter by category, check sizing, and submit orders directly on the website.
- **Success:** Visitors arriving from Instagram quickly verify product quality, pick the right size with confidence, and submit complete preorder requests on the website.

## Positioning

- **Preorder-based cross-border curation for Bangladesh (`Estd. 2023`):** Brings worldwide fashion silhouettes (tailored wide-leg woolens, embroidered raw denim, mandarin-collar outerwear, pointed Chelsea boots) directly to Bangladesh on a preorder batch model rather than mass-market local stock.
- **In-hand proof & community trust:** Backed by `@ootd.cross_borders` (16.1K+ followers, 116+ drops, verified DM reviews, air-freight parcel highlights) and sister handle `@ootd.extrass_`.

## Operating Context

- **Discovery channel:** Primarily mobile traffic coming from Instagram (`@ootd.cross_borders` and `@ootd.extrass_`).
- **Order & fulfillment workflow:** Shoppers place orders directly on the website; per-batch payment terms, sizing edge cases, and dispatch confirmations are coordinated via Instagram DM. Parcels are sourced internationally, air-freighted into Dhaka, and delivered locally (Inside Dhaka `৳80`, Outside Dhaka `৳150`).

## Capabilities and Constraints

- **Confirmed capabilities:**
  - Browseable catalog across 4 departments (`Bottoms`, `Jackets`, `Footwear`, `Accessories`) with URL-synced search, category, price band, and sort controls.
  - Product detail pages with full-screen tap-to-zoom inspection, piece-specific size charts, and size selection.
  - Persistent preorder bag (`localStorage`) with multi-item undo and Bangladesh delivery zone selection.
  - Website-based order submission flow (currently client-side Order Slip; **undecided/pending:** backend persistence/webhook destination such as database, Google Sheets, Telegram, or email for capturing website orders server-side).
- **Explicitly undecided facts (do not fabricate):**
  - **Payment & advance terms:** Undecided / varies per batch — keep payment and deposit rules confirmed per order via Instagram DM rather than promising a fixed advance percentage or online gateway.
  - **Batch cutoff dates & live stock slots:** No live inventory or cutoff calendar is connected yet.
  - **Exact `@ootd.extrass_` catalog integration:** Linked as sister page; whether its items live in the same catalog is undecided.

## Brand Commitments

- **Name & bio identity:** `OOTD Cross Borders` · `Outfit Of The Day 🇧🇩` · `Preorder based` · `Bringing worldwide fashion` · `•Estd. 2023`.
- **Handles:** `@ootd.cross_borders` (primary) and `@ootd.extrass_` (sister handle).
- **Official logo assets:** Authentic black-and-white magazine-cutout `OOTD` emblem at `public/brand/logo-mark.png` and circular crop at `public/brand/logo.png`.
- **Currency & geography:** Bangladeshi Taka (`৳` / `Tk`), Dhaka and nationwide Bangladesh delivery.

## Evidence on Hand

- **Real brand identity & pricing:** 11 active preorder pieces and BDT prices (`৳1,200`–`৳7,000`) sourced from `@ootd.cross_borders` public Instagram posts in `lib/products.ts`.
- **Real logo:** Extracted from the `@ootd.cross_borders` profile avatar (`public/brand/logo-mark.png`, `public/brand/logo.png`).
- **Real product photography:** All 11 product images in `public/products/*.jpg` are sourced directly from `@ootd.cross_borders` public Instagram posts. Highlight review quotes are concise community summaries until verbatim DM screenshots are added.

## Product Principles

1. **Orders happen on the website first:** Make selecting a piece, verifying size, and submitting a preorder fast and reliable directly in the browser.
2. **Respect mobile Instagram-bio traffic:** Load immediately with zero blocking splash curtains and comfortable 44×44px touch targets.
3. **Never fabricate preorder terms:** Keep payment/advance details honest to the per-batch DM confirmation workflow until fixed gateway/policy rules are established.
4. **Show proof before asking for commitment:** Put sizing accuracy, garment details, and cross-border delivery expectations upfront at decision points.

## Accessibility & Inclusion

- Target WCAG AA text contrast (≥4.5:1), full keyboard accessibility (`Escape` dismissal, focus management, ARIA dialog roles on modals), and ≥44×44px touch targets across mobile checkout and navigation.
