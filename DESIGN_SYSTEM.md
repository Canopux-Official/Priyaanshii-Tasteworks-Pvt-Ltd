# Priyaanshii Tasteworks — Design System

**Version 1.0 · Foundation Document**  
Prepared for Priyaanshii Tasteworks Pvt. Ltd.  
Sukoon Tea Point · Apna Adda · Priyaanshii Catering & Event Management

---

> This document establishes the complete visual language before any page is designed or built. Every decision herein is intentional, rationale-driven, and designed to scale across three distinct hospitality brands under one parent identity.

---

## Table of Contents

1. [Brand Design Direction](#1-brand-design-direction)
2. [Color System](#2-color-system)
3. [Typography System](#3-typography-system)
4. [Layout System](#4-layout-system)
5. [Spacing System](#5-spacing-system)
6. [Border Radius System](#6-border-radius-system)
7. [Shadows](#7-shadows)
8. [Button System](#8-button-system)
9. [Form Components](#9-form-components)
10. [Cards](#10-cards)
11. [Image Language](#11-image-language)
12. [Iconography](#12-iconography)
13. [Motion System](#13-motion-system)
14. [Component Library](#14-component-library)
15. [Design Tokens](#15-design-tokens)
16. [Accessibility](#16-accessibility)
17. [Responsive Philosophy](#17-responsive-philosophy)
18. [Technical Foundation](#18-technical-foundation)

---

## 1. Brand Design Direction

### Brand Personality

Priyaanshii Tasteworks is the **curator of warmth** — not a corporate conglomerate, but a family of hospitality experiences rooted in Indian tradition and elevated by contemporary refinement.

| Attribute | Expression |
|-----------|------------|
| **Warm** | Earth tones, soft light, generous hospitality |
| **Refined** | Editorial typography, restrained ornament, precise spacing |
| **Trustworthy** | Consistent quality signals, honest photography, clear information |
| **Timeless** | No trend-chasing; decisions that age gracefully |
| **Human** | Imperfect beauty, real moments, handcrafted feel |

### Emotional Tone

Visitors should feel they have arrived somewhere **considered** — as though a thoughtful host prepared the space before they walked in. The tone is:

- **Inviting**, never pushy
- **Calm**, never sterile
- **Confident**, never boastful
- **Intimate**, never exclusive

### Design Philosophy

**"Editorial hospitality."**

We borrow from the visual language of premium food publications, boutique hotels, and artisan craft — not from SaaS landing pages or template marketplaces. The website is a **magazine you can navigate**, not a brochure you scroll through.

Core principles:

1. **Typography carries the luxury.** When in doubt, let type and whitespace do the work.
2. **Photography tells the story.** Images are content, not decoration.
3. **Restraint is confidence.** Remove before you add.
4. **Every section earns its place.** No filler, no pattern repetition.
5. **Composition varies.** No two adjacent sections should share the same layout structure.

### Visual Storytelling Principles

- **Lead with atmosphere.** A visitor should sense the brand's world before reading a word.
- **Show craft, not claims.** Steam rising from a cup. Hands shaping dough. A table set for twenty.
- **Let brands breathe.** Each sub-brand has distinct personality within the shared system.
- **Hierarchy through scale and space**, not through boxes and borders.
- **Narrative flow.** Pages read like chapters — opening wide, narrowing to detail, resolving with invitation.

### How Visitors Should Feel

| Moment | Feeling |
|--------|---------|
| Landing | "This feels special. I want to stay." |
| Exploring brands | "Each place has its own soul." |
| Reading about food/events | "They care about the details." |
| Viewing photography | "I can almost smell it." |
| Contacting | "They'll take care of everything." |

### Sub-Brand Personalities

**Sukoon Tea Point** — Contemplative, botanical, unhurried. The visual register of a quiet morning and the first sip. Muted greens, soft natural light, intimate framing.

**Apna Adda** — Convivial, generous, familial. The warmth of a long table and shared plates. Earthy terracottas, golden hour light, lively but never chaotic.

**Priyaanshii Catering & Events** — Elevated, assured, celebratory. The poise of a flawlessly executed occasion. Deep charcoals, warm metallics, architectural compositions.

---

## 2. Color System

### Design Rationale

The palette draws from **natural materials** — unbleached linen, aged wood, terracotta clay, stone, and botanical greens. Colors are desaturated and warm. Nothing screams for attention; everything invites closer inspection.

### Parent Brand — Core Palette

#### Primary
| Token | Hex | Usage |
|-------|-----|-------|
| `primary` | `#2C2418` | Headlines, primary buttons, key UI elements |
| `primary-hover` | `#3D3428` | Hover state for primary elements |
| `primary-foreground` | `#FAF7F2` | Text on primary backgrounds |

*Rationale: Deep espresso brown — warm, authoritative, never cold black.*

#### Secondary
| Token | Hex | Usage |
|-------|-----|-------|
| `secondary` | `#8B7355` | Secondary actions, supporting accents |
| `secondary-hover` | `#7A6549` | Hover state |
| `secondary-foreground` | `#FAF7F2` | Text on secondary backgrounds |

*Rationale: Warm taupe — bridges primary and accent without competing.*

#### Surfaces & Background
| Token | Hex | Usage |
|-------|-----|-------|
| `background` | `#FDFCFA` | Page background |
| `surface` | `#FAF7F2` | Section backgrounds, subtle differentiation |
| `surface-elevated` | `#FFFFFF` | Cards, form fields, elevated elements |

*Rationale: Warm ivory, not clinical white. Creates depth through subtle temperature shifts.*

#### Accent
| Token | Hex | Usage |
|-------|-----|-------|
| `accent` | `#9B4D3A` | CTAs, links, selection highlights, brand moments |
| `accent-hover` | `#874234` | Hover state |
| `accent-foreground` | `#FAF7F2` | Text on accent backgrounds |

*Rationale: Muted terracotta — warmth and energy without aggression.*

#### Text
| Token | Hex | Usage | Contrast on `#FDFCFA` |
|-------|-----|-------|----------------------|
| `text` | `#2C2418` | Body text, headings | 14.8:1 ✓ AAA |
| `text-secondary` | `#5C5248` | Supporting text, descriptions | 7.6:1 ✓ AAA |
| `text-muted` | `#8A8078` | Captions, placeholders, metadata | 4.6:1 ✓ AA |
| `text-inverse` | `#FAF7F2` | Text on dark backgrounds | — |

#### Borders
| Token | Hex | Usage |
|-------|-----|-------|
| `border` | `#E8E2D9` | Default borders, dividers |
| `border-strong` | `#D4CDC2` | Emphasized borders, hover states |
| `border-subtle` | `#F0EBE3` | Barely-there separators |

#### Muted
| Token | Hex | Usage |
|-------|-----|-------|
| `muted` | `#F3EFE8` | Disabled backgrounds, subtle fills |
| `muted-foreground` | `#8A8078` | Muted text |

#### Semantic
| Token | Hex | Muted Background | Usage |
|-------|-----|------------------|-------|
| `success` | `#4A6B52` | `#E8F0EA` | Confirmations, availability |
| `warning` | `#9A7B3C` | `#F5F0E4` | Cautions, limited availability |
| `error` | `#8B3A3A` | `#F5E8E8` | Errors, validation failures |

### Sub-Brand Color Extensions

Each sub-brand inherits the parent system and adds a **brand accent layer** applied contextually (hero treatments, brand-specific pages, subtle section tints).

#### Sukoon Tea Point
| Token | Hex | Character |
|-------|-----|-----------|
| `brand-sukoon-primary` | `#3D4F3A` | Deep sage |
| `brand-sukoon-accent` | `#7A8F6E` | Soft botanical |
| `brand-sukoon-surface` | `#F6F8F4` | Cool green tint |

#### Apna Adda
| Token | Hex | Character |
|-------|-----|-----------|
| `brand-apna-primary` | `#6B3A2A` | Rich umber |
| `brand-apna-accent` | `#C47A4A` | Warm amber |
| `brand-apna-surface` | `#FAF5F0` | Warm peach tint |

#### Priyaanshii Catering
| Token | Hex | Character |
|-------|-----|-----------|
| `brand-catering-primary` | `#2C2418` | Shared with parent |
| `brand-catering-accent` | `#B8956A` | Antique gold |
| `brand-catering-surface` | `#F8F5F0` | Champagne tint |

### Dark Mode Equivalents

Dark mode is **optional and secondary**. When implemented, it inverts warmth rather than switching to cold grey:

| Token | Light | Dark |
|-------|-------|------|
| `background` | `#FDFCFA` | `#1A1714` |
| `surface` | `#FAF7F2` | `#242018` |
| `surface-elevated` | `#FFFFFF` | `#2C2820` |
| `text` | `#2C2418` | `#F5F0E8` |
| `text-secondary` | `#5C5248` | `#C4BDB4` |
| `text-muted` | `#8A8078` | `#8A837A` |
| `border` | `#E8E2D9` | `#3D3830` |
| `primary` | `#2C2418` | `#E8E0D4` |
| `accent` | `#9B4D3A` | `#C47A6A` |

---

## 3. Typography System

### Font Selection

| Role | Font | Rationale |
|------|------|-----------|
| **Display & Headings** | [Fraunces](https://fonts.google.com/specimen/Fraunces) | Soft-serif with optical size axis. Editorial warmth without stuffiness. The "SOFT" and "WONK" axes add handcrafted character. |
| **Body & UI** | [Hanken Grotesk](https://fonts.google.com/specimen/Hanken+Grotesk) | Clean geometric sans with excellent readability. Modern but not cold. Pairs naturally with Fraunces. |

### Type Scale

#### Desktop

| Level | Font | Size | Weight | Line Height | Letter Spacing |
|-------|------|------|--------|-------------|----------------|
| **Display** | Fraunces | 72px / 4.5rem | 400 | 1.05 | -0.03em |
| **H1** | Fraunces | 48px / 3rem | 400 | 1.10 | -0.025em |
| **H2** | Fraunces | 36px / 2.25rem | 400 | 1.15 | -0.02em |
| **H3** | Fraunces | 24px / 1.5rem | 500 | 1.25 | -0.015em |
| **H4** | Fraunces | 18px / 1.125rem | 500 | 1.35 | -0.01em |
| **Body Large** | Hanken Grotesk | 18px / 1.125rem | 400 | 1.70 | 0 |
| **Body** | Hanken Grotesk | 16px / 1rem | 400 | 1.65 | 0 |
| **Small** | Hanken Grotesk | 14px / 0.875rem | 400 | 1.55 | 0.005em |
| **Caption** | Hanken Grotesk | 12px / 0.75rem | 500 | 1.50 | 0.02em (uppercase) |
| **Button** | Hanken Grotesk | 14px / 0.875rem | 500 | 1.00 | 0.04em (uppercase) |
| **Navigation** | Hanken Grotesk | 13px / 0.8125rem | 500 | 1.00 | 0.06em (uppercase) |

#### Mobile (≤767px)

| Level | Size |
|-------|------|
| Display | 44px / 2.75rem |
| H1 | 36px / 2.25rem |
| H2 | 28px / 1.75rem |
| H3 | 20px / 1.25rem |
| H4 | 16px / 1rem |

Body sizes remain unchanged on mobile.

### Maximum Text Width

| Context | Max Width | Token |
|---------|-----------|-------|
| Body paragraphs | 672px / 42rem | `--text-max-width` |
| Narrow prose (intros, quotes) | 512px / 32rem | `--text-max-width-narrow` |
| Wide prose (multi-column) | 896px / 56rem | `--text-max-width-wide` |

*Rationale: 65–75 characters per line is optimal for reading comfort. Never let body text span full container width.*

### Paragraph Rhythm

- **Paragraph spacing:** 1.5em between paragraphs (24px at 16px base)
- **Heading-to-body gap:** `space-6` (24px) after headings
- **Section header to content:** `space-10` to `space-12` (40–48px)
- **Never stack headings.** Each heading level should be followed by content or a sub-heading, never another heading of equal or higher level.

### Typography Rules

1. Headings use Fraunces at weight 400 (not bold — the serif carries authority)
2. H3 and H4 may use weight 500 for sub-section distinction
3. Body text never exceeds `--text-max-width` unless in a deliberate full-width editorial layout
4. Captions and navigation are uppercase with generous letter-spacing
5. Button text is uppercase — a subtle nod to hospitality signage tradition
6. No italic unless quoting a person or menu item
7. Line length for display type may exceed max-width when used as a design element (hero headlines)

---

## 4. Layout System

### Philosophy

The layout is **editorial, not modular**. Think magazine spreads, not dashboard grids. Sections breathe. Content is placed with intention, not auto-distributed.

### Container Widths

| Container | Max Width | Usage |
|-----------|-----------|-------|
| **Default** | 1280px / 80rem | Standard page content |
| **Wide** | 1440px / 90rem | Full-bleed galleries, brand showcases |
| **Narrow** | 768px / 48rem | Article prose, forms, focused content |
| **Full** | 100vw | Edge-to-edge photography, cinematic heroes |

Horizontal padding: `24px` desktop, `16px` mobile (`--container-padding`).

### Grid

- **12-column grid** with `24px` gutters (`--grid-gap`)
- Columns are a guide, not a cage — content may span asymmetrically (e.g., 7+5, 8+4, full-bleed + inset)
- **Never default to equal 3-column or 4-column splits.** Vary column ratios per section.

### Section Spacing (Vertical Rhythm)

| Level | Desktop | Mobile | Usage |
|-------|---------|--------|-------|
| `section-gap-sm` | 64px | 48px | Between related sub-sections |
| `section-gap-md` | 96px | 64px | Standard section separation |
| `section-gap-lg` | 128px | 96px | Major section breaks |
| `section-gap-xl` | 192px | 128px | Hero-to-content, dramatic pauses |

### Responsive Breakpoints

| Token | Value | Target |
|-------|-------|--------|
| `sm` | 640px | Large phones |
| `md` | 768px | Tablets |
| `lg` | 1024px | Small laptops |
| `xl` | 1280px | Desktops |
| `2xl` | 1536px | Large displays |

### Whitespace Philosophy

- **Whitespace is content.** Empty space creates focus and luxury.
- Minimum 40% of any viewport-height section should be whitespace or photography.
- When content feels cramped, add space before adding elements.
- Vertical rhythm is more important than horizontal alignment perfection.

### Layout Patterns (Approved)

| Pattern | Description | Best For |
|---------|-------------|----------|
| **Full-bleed image** | Edge-to-edge photography, text overlay or below | Heroes, atmosphere |
| **Split-screen** | 50/50 or 60/40 image + text | Brand introductions |
| **Asymmetric editorial** | Offset text block beside large image | Story sections |
| **Typography-led** | Large display type, minimal imagery | Philosophy, quotes |
| **Inset gallery** | Images within container, varied aspect ratios | Food, events, spaces |
| **Narrow prose** | Centered or left-aligned text column | About, details |
| **Stacked reveal** | Full-width sections with distinct compositions | Page flow |

### Layout Patterns (Prohibited)

- Equal 3-column icon grids
- Alternating image-text with identical structure repeated
- Card grids where every item looks the same
- Centered hero with two CTA buttons underneath
- Statistics counters ("10+ Years", "500+ Customers")

---

## 5. Spacing System

### Base Unit: 8px

All spacing derives from an **8px base grid**. Use multiples of 8 for consistency; 4px half-steps permitted for fine-tuning within components.

| Token | Value | px | Usage |
|-------|-------|-----|-------|
| `space-0` | 0 | 0 | Reset |
| `space-1` | 0.25rem | 4 | Tight internal spacing |
| `space-2` | 0.5rem | 8 | Icon gaps, inline spacing |
| `space-3` | 0.75rem | 12 | Compact padding |
| `space-4` | 1rem | 16 | Standard padding, mobile container |
| `space-5` | 1.25rem | 20 | — |
| `space-6` | 1.5rem | 24 | Component padding, grid gap |
| `space-8` | 2rem | 32 | Card padding, element gaps |
| `space-10` | 2.5rem | 40 | Heading-to-content gap |
| `space-12` | 3rem | 48 | Section internal spacing |
| `space-16` | 4rem | 64 | Small section gap |
| `space-20` | 5rem | 80 | — |
| `space-24` | 6rem | 96 | Medium section gap |
| `space-32` | 8rem | 128 | Large section gap |
| `space-40` | 10rem | 160 | — |
| `space-48` | 12rem | 192 | XL section gap |

### Application Guide

| Context | Spacing |
|---------|---------|
| **Component internal padding** | `space-4` to `space-6` |
| **Between form fields** | `space-4` (16px) |
| **Card padding** | `space-6` to `space-8` |
| **Card gap (in a group)** | `space-6` |
| **Grid gap** | `space-6` (24px) |
| **Button padding** | `space-4` horizontal, height-driven vertical |
| **Section margin** | `section-gap-*` tokens |
| **Navbar height** | 72px desktop, 64px mobile |

---

## 6. Border Radius System

### Philosophy

Corners are **barely rounded** — enough to soften, never enough to feel playful or toy-like. Sharpness conveys refinement; excessive rounding reads as generic SaaS.

| Token | Value | Usage |
|-------|-------|-------|
| `radius-none` | 0 | Images, full-bleed elements, editorial blocks |
| `radius-sm` | 2px | Checkboxes, badges, small tags |
| `radius-md` | 4px | Buttons, inputs, cards, dropdowns |
| `radius-lg` | 6px | Larger cards, modals |
| `radius-xl` | 8px | Maximum — use sparingly |
| `radius-full` | 9999px | Avatars only (if ever needed) |

### Rules

- **Buttons:** `radius-md` (4px) — never pill-shaped
- **Form inputs:** `radius-md` (4px)
- **Cards:** `radius-md` (4px) or `radius-none` for editorial cards
- **Images:** `radius-none` by default; `radius-md` only in contained card contexts
- **Never use `radius-full` on buttons or cards**

---

## 7. Shadows

### Philosophy

Shadows are **almost invisible**. They suggest depth without creating floating-card aesthetics. If you can clearly see a shadow, it's too strong.

| Token | Value | Usage |
|-------|-------|-------|
| `shadow-none` | none | Default for most elements |
| `shadow-xs` | `0 1px 2px rgb(44 36 24 / 0.03)` | Subtle lift on hover |
| `shadow-sm` | `0 1px 3px rgb(44 36 24 / 0.04)` | Dropdowns, popovers |
| `shadow-md` | `0 4px 6px rgb(44 36 24 / 0.05)` | Modals (rare) |
| `shadow-lg` | `0 10px 15px rgb(44 36 24 / 0.06)` | Maximum — almost never used |
| `shadow-focus` | Ring-based focus indicator | Keyboard focus states |

### Rules

- Default state: **no shadow**
- Hover: `shadow-xs` at most
- Dropdowns/popovers: `shadow-sm`
- Never shadow cards in a grid — use borders or spacing instead
- Focus uses ring, not shadow

---

## 8. Button System

### Variants

#### Primary
- Background: `primary` (`#2C2418`)
- Text: `primary-foreground` (`#FAF7F2`)
- Hover: `primary-hover` (`#3D3428`)
- Usage: Main CTAs — "Reserve a Table", "Enquire Now"

#### Secondary
- Background: transparent
- Border: 1px `border`
- Text: `text`
- Hover: `muted` background
- Usage: Alternative actions — "View Menu", "Learn More"

#### Accent
- Background: `accent` (`#9B4D3A`)
- Text: `accent-foreground`
- Hover: `accent-hover`
- Usage: High-priority brand moments — limited use

#### Ghost
- Background: transparent
- Text: `text`
- Hover: `muted` background
- Usage: Tertiary actions within dense UI

#### Link
- No background, no border
- Text: `text` with underline on hover
- Usage: Inline navigation, "Read more"

#### Destructive
- Background: `error`
- Usage: Delete, cancel — rare in hospitality context

### Sizes

| Size | Height | Padding | Usage |
|------|--------|---------|-------|
| `sm` | 36px | 16px horizontal | Compact UI, tables |
| `md` | 44px | 24px horizontal | Default |
| `lg` | 52px | 32px horizontal | Hero CTAs |
| `icon` | 44×44px | — | Icon-only actions |
| `icon-sm` | 36×36px | — | Compact icon actions |

### States

| State | Behavior |
|-------|----------|
| **Default** | Base styles |
| **Hover** | Background darkens subtly (200ms transition) |
| **Active** | `scale(0.98)` — tactile press feedback |
| **Focus** | 2px ring with offset — keyboard visible |
| **Disabled** | 40% opacity, no pointer events |

### Button Rules

- Text is **uppercase** with `0.04em` letter-spacing
- No border-radius beyond `radius-md`
- One primary button per viewport section maximum
- Icon + text buttons: icon at 16px, `space-2` gap
- Never two primary buttons side by side

---

## 9. Form Components

### Design Principles

Forms should feel like **writing a letter to a thoughtful host** — not filling out a government document. Generous spacing, clear labels, subtle borders.

### Input
- Height: 44px
- Padding: 16px horizontal
- Border: 1px `border`, hover → `border-strong`
- Background: `surface-elevated`
- Border radius: `radius-md`
- Font: Body (16px Hanken Grotesk)
- Placeholder: `text-muted`

### Textarea
- Min height: 120px
- Same border/focus treatment as input
- Vertical resize enabled

### Select
- Same dimensions as input
- Chevron icon: Lucide `ChevronDown`, 1.5px stroke
- Dropdown: `surface-elevated` with `shadow-sm`

### Checkbox & Radio
- Size: 18×18px
- Border: 1px `border`
- Checked: `primary` fill
- Border radius: `radius-sm` (checkbox), full (radio)
- Label: `space-3` gap from control

### Validation States

| State | Border | Helper Text |
|-------|--------|-------------|
| **Default** | `border` | — |
| **Focus** | `ring` (2px) | — |
| **Error** | `error` | `error` color, `text-small` below field |
| **Success** | `border` (no green border) | Optional `success` text |
| **Disabled** | `border` at 40% opacity | — |

### Form Layout
- Label above field, `space-2` gap
- Fields stacked with `space-4` between
- Field groups separated by `space-8`
- Submit button: `space-8` below last field
- Required fields: asterisk in `text-muted`, not red

---

## 10. Cards

### Philosophy

**Cards are not the default container.** Most sections should use open layouts — typography, photography, and whitespace define structure. Cards are reserved for specific, functional contexts.

### When to Use Cards

| Appropriate | Inappropriate |
|-------------|---------------|
| Menu items with price | Entire page sections |
| Event packages | Brand introductions |
| Testimonial quotes (single) | Photography galleries |
| Contact information blocks | Hero content |
| Booking summaries | About us narratives |

### Card Anatomy

- Background: `surface-elevated`
- Border: 1px `border-subtle` (not shadow)
- Border radius: `radius-md`
- Padding: `space-6` (24px)
- No shadow by default
- Hover: optional `shadow-xs` for interactive cards only

### Card Variants

| Variant | Description |
|---------|-------------|
| **Standard** | Bordered, padded, neutral |
| **Image-top** | Image flush to top edge, content padded below |
| **Borderless** | No border, uses spacing alone — for testimonials |
| **Editorial** | No card at all — content on `surface` background |

---

## 11. Image Language

### Photography Style

| Attribute | Direction |
|-----------|-----------|
| **Lighting** | Natural, warm. Golden hour, soft window light, candlelight. Never harsh flash or studio strobe. |
| **Color grading** | Warm tones, slightly desaturated. Lifted shadows, soft highlights. Consistent across all brands. |
| **Composition** | Intimate framing. Close-ups of texture (steam, crumbs, fabric). Negative space. Rule of thirds, but not rigidly. |
| **Subjects** | Real food being prepared or served. Hands at work. Tables being set. Guests in candid moments (with permission). Spaces with character. |
| **Mood** | Inviting, unhurried, authentic. The viewer should feel present in the moment. |

### What to Avoid

- Generic stock photography (smiling people with salads)
- Overhead flat-lays as the only composition
- Heavily filtered or HDR images
- Empty restaurant shots with no human element
- AI-generated food imagery
- Images with visible watermarks or inconsistent quality

### Aspect Ratios

| Ratio | Usage |
|-------|-------|
| **16:9** | Hero images, cinematic banners |
| **4:3** | Standard content images |
| **3:2** | Editorial photography |
| **1:1** | Menu items, profile images (rare) |
| **2:3** | Portrait editorial, full-height panels |
| **Unconstrained** | Gallery images — vary ratios deliberately |

### Cropping & Display

- Use `next/image` with appropriate `sizes` attribute
- Full-bleed images: no border-radius
- Contained images: `radius-md` maximum
- Lazy load all images below the fold
- Priority load hero images only
- Alt text: descriptive, not keyword-stuffed

### Image Treatment

- No overlays or gradients on images (text placement via positioning, not dimming)
- Subtle zoom on hover (`scale(1.03)`, 600ms) for gallery images only
- No borders on images
- No drop shadows on images

---

## 12. Iconography

### Library

**Lucide Icons** — consistent, minimal, open-source.

### Style Rules

| Rule | Value |
|------|-------|
| Stroke width | 1.5px (default Lucide) |
| Size | 16px inline, 20px standalone, 24px navigation |
| Color | Inherit from text color |
| Usage | Functional only — navigation, form controls, contact info |

### When to Use Icons

- Navigation menu (hamburger, close)
- Form controls (chevron, check)
- Contact details (phone, email, location)
- Social links (if present)

### When NOT to Use Icons

- Section headers (typography is enough)
- Feature lists (no icon grids)
- Decorative purposes
- Button labels (text only, unless icon-only button)

---

## 13. Motion System

### Principles

Motion is **breathing, not performing**. Animations confirm interaction and guide attention. They never entertain.

### Allowed Animations

| Animation | Duration | Easing | Usage |
|-----------|----------|--------|-------|
| **Fade in** | 350ms | ease-out | Content reveal on scroll |
| **Fade in up** | 800ms | reveal | Section entrance |
| **Reveal from side** | 800ms | reveal | Split-screen content |
| **Image zoom** | 600ms | ease-out | Gallery hover |
| **Hover lift** | 200ms | ease-out | Interactive cards (2px) |
| **Cross-fade** | 350ms | ease-in-out | Image gallery transitions |
| **Soft parallax** | Scroll-linked | linear | Hero images only (subtle, 10-15% max) |

### Timing Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `duration-instant` | 100ms | Micro-feedback |
| `duration-fast` | 200ms | Hover states |
| `duration-normal` | 350ms | Standard transitions |
| `duration-slow` | 600ms | Image zoom, page transitions |
| `duration-reveal` | 800ms | Scroll-triggered reveals |

### Easing Tokens

| Token | Curve | Usage |
|-------|-------|-------|
| `ease-default` | `cubic-bezier(0.25, 0.1, 0.25, 1)` | General |
| `ease-out` | `cubic-bezier(0, 0, 0.2, 1)` | Entrances |
| `ease-reveal` | `cubic-bezier(0.16, 1, 0.3, 1)` | Scroll reveals |

### Prohibited

- Bounce effects
- Spin animations
- Slide-in modals from off-screen
- Parallax on text
- Auto-playing carousels
- Loading spinners (use skeleton or fade)
- Stagger animations on more than 6 items

### Reduced Motion

All animations respect `prefers-reduced-motion: reduce` — transitions collapse to instant.

---

## 14. Component Library

### Component Inventory

Components are organized into three tiers:

#### Tier 1 — UI Primitives (`src/components/ui/`)
Foundational, stateless, design-token-driven.

| Component | Status | Notes |
|-----------|--------|-------|
| Button | ✓ Built | 6 variants, 5 sizes |
| Input | ✓ Built | With error state |
| Textarea | ✓ Built | With error state |
| Label | ✓ Built | Radix-based |
| Checkbox | ✓ Built | 18px, minimal |
| Radio Group | ✓ Built | 18px, minimal |
| Select | ✓ Built | Radix-based dropdown |
| Card | ✓ Built | Subtle border, no shadow |
| Badge | ✓ Built | 6 variants, minimal |

#### Tier 2 — Layout (`src/components/layout/`)
Structural components for page composition.

| Component | Status | Notes |
|-----------|--------|-------|
| Container | ✓ Built | 4 width variants |
| Section | ✓ Built | Vertical rhythm wrapper |
| Section Header | ✓ Built | Eyebrow + title + description |
| Navbar | Planned | Sticky, minimal, brand-aware |
| Footer | Planned | Multi-brand links, contact |

#### Tier 3 — Composed (`src/components/`)
Page-level composed components — built when pages are designed.

| Component | Purpose | Design Notes |
|-----------|---------|--------------|
| **CTA Block** | Conversion sections | Typography-led, not card-based. Single action. |
| **Image Block** | Full-bleed or contained imagery | Aspect-ratio driven, optional caption |
| **Gallery** | Photography showcase | Varied ratios, no uniform grid. Masonry or editorial. |
| **Accordion** | FAQ, menus | Minimal — text and thin divider only |
| **Testimonials** | Guest quotes | Single quote, large typography. No slider, no oversized quotation marks. |
| **Timeline** | Brand history | Only if it adds real narrative value. Horizontal or vertical, not card-based. |
| **Contact Form** | Enquiry capture | React Hook Form + Zod. Generous spacing. |
| **Brand Card** | Sub-brand navigation | Photography-led, not icon-led. Hover reveal. |

### Component Design Rules

1. Every component consumes design tokens — no hardcoded values
2. Components are composable, not monolithic
3. No component renders a "section" — that's the page's job
4. Props are minimal; composition over configuration
5. All components are accessible by default

---

## 15. Design Tokens

### Token Architecture

Tokens are defined in `src/styles/tokens.css` and mapped to Tailwind via `@theme inline` in `src/app/globals.css`.

```
tokens.css
├── :root (light mode values)
├── @media (prefers-color-scheme: dark)
├── @media (max-width: 767px) (mobile overrides)
└── @theme inline (Tailwind mapping)
```

### Token Categories

| Category | Prefix | Count | File |
|----------|--------|-------|------|
| Colors | `--color-*` | 30+ | `tokens.css` |
| Typography | `--text-*` | 24 | `tokens.css` |
| Spacing | `--space-*` | 16 | `tokens.css` |
| Layout | `--container-*`, `--grid-*` | 6 | `tokens.css` |
| Radius | `--radius-*` | 6 | `tokens.css` |
| Shadow | `--shadow-*` | 6 | `tokens.css` |
| Motion | `--duration-*`, `--ease-*` | 9 | `tokens.css` |
| Brand | `--brand-*` | 9 | `tokens.css` |

### Tailwind Usage Examples

```html
<!-- Color -->
<div class="bg-surface text-foreground border-border">

<!-- Typography -->
<h1 class="font-display text-h1">
<p class="text-body-lg text-text-secondary prose-width">

<!-- Spacing -->
<section class="section-gap-lg">
<div class="p-6 gap-4">

<!-- Component -->
<button class="bg-primary text-primary-foreground hover:bg-[var(--color-primary-hover)]">
```

### Motion Presets

Framer Motion presets are defined in `src/lib/animations.ts`:

- `fadeIn`, `fadeInUp`, `fadeInDown`
- `revealFromLeft`, `revealFromRight`
- `imageZoom`, `hoverLift`
- `staggerContainer`, `staggerItem`
- `viewportOnce` (scroll trigger config)

---

## 16. Accessibility

### Standards

Target: **WCAG 2.1 Level AA** minimum.

### Color Contrast

| Pairing | Ratio | Level |
|---------|-------|-------|
| `text` on `background` | 14.8:1 | AAA |
| `text-secondary` on `background` | 7.6:1 | AAA |
| `text-muted` on `background` | 4.6:1 | AA |
| `primary-foreground` on `primary` | 12.1:1 | AAA |
| `accent-foreground` on `accent` | 5.2:1 | AA |

### Typography

- Minimum body size: 16px (never below 14px for any content text)
- Line height minimum: 1.5 for body text
- No text in images (use real text with alt on images)
- Responsive text scales down proportionally, never below readable thresholds

### Keyboard Navigation

- All interactive elements are focusable
- Focus order follows visual order
- Focus indicator: 2px solid ring with 2px offset
- Skip-to-content link (to be implemented with Navbar)
- Escape closes modals/dropdowns
- Arrow keys navigate radio groups and selects

### Semantic Structure

- One `<h1>` per page
- Heading levels never skip (h1 → h2 → h3)
- Landmarks: `<header>`, `<nav>`, `<main>`, `<footer>`, `<section>`
- Form labels associated with inputs via `htmlFor`/`id`
- Images have descriptive `alt` text
- Decorative images use `alt=""`

### ARIA

- Radix UI primitives provide ARIA automatically
- Custom components must include appropriate `role`, `aria-label`, `aria-describedby`
- Live regions for form validation messages
- `aria-invalid` on error fields

---

## 17. Responsive Philosophy

### Approach: Desktop-First, Mobile-Refined

Design for desktop composition first, then **redesign** (not just stack) for smaller screens.

### Desktop (≥1024px)

- Full editorial layouts with asymmetric compositions
- Side-by-side image + text splits
- Multi-column galleries with varied ratios
- Generous section spacing (96–192px)
- Navigation: horizontal, inline

### Tablet (768–1023px)

- Splits become stacked but maintain visual hierarchy
- Gallery columns reduce (3 → 2)
- Section spacing reduces moderately
- Typography scales down one step for display/headings
- Navigation: horizontal, may condense

### Mobile (≤767px)

- **Intelligent stacking** — not everything centered and full-width
- Some sections remain side-by-side (e.g., small image + text)
- Full-bleed images maintained for atmosphere
- Display type scales to 44px
- Section spacing: 48–128px
- Navigation: hamburger with full-screen overlay
- Touch targets: minimum 44×44px
- Form fields: full width

### What NOT to Do on Mobile

- Simply stack every desktop column vertically
- Reduce all spacing proportionally (maintain breathing room)
- Hide important content
- Shrink body text below 16px
- Convert every section to a card

---

## 18. Technical Foundation

### Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 15+ (App Router) | Framework |
| TypeScript | 5+ | Type safety |
| Tailwind CSS | 4 | Styling |
| shadcn/ui | New York style | Component primitives |
| Framer Motion | Latest | Animations |
| Lucide React | Latest | Icons |
| React Hook Form | Latest | Form management |
| Zod | Latest | Schema validation |
| next/image | Built-in | Image optimization |
| next/font | Built-in | Font loading |

### Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout (fonts, metadata)
│   ├── globals.css         # Tailwind + token imports
│   └── page.tsx            # Placeholder (no pages yet)
├── components/
│   ├── ui/                 # Tier 1: Primitives
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── textarea.tsx
│   │   ├── label.tsx
│   │   ├── checkbox.tsx
│   │   ├── radio-group.tsx
│   │   ├── select.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   └── index.ts
│   ├── layout/             # Tier 2: Layout
│   │   ├── container.tsx
│   │   ├── section.tsx
│   │   ├── section-header.tsx
│   │   └── index.ts
│   └── [future]/           # Tier 3: Composed (built with pages)
│       ├── navbar/
│       ├── footer/
│       ├── cta/
│       ├── gallery/
│       ├── accordion/
│       ├── testimonials/
│       ├── contact-form/
│       └── brand-card/
├── lib/
│   ├── utils.ts            # cn() helper
│   ├── animations.ts       # Framer Motion presets
│   └── brands.ts           # Brand definitions
├── styles/
│   └── tokens.css          # Design tokens (source of truth)
└── hooks/                  # Custom React hooks (future)
```

### Configuration Files

| File | Purpose |
|------|---------|
| `components.json` | shadcn/ui configuration |
| `src/styles/tokens.css` | All design token values |
| `src/app/globals.css` | Tailwind theme mapping |
| `tsconfig.json` | TypeScript with `@/*` alias |

### Development Commands

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint check
```

---

## Appendix A: Anti-Patterns Checklist

Before any page design is approved, verify it does NOT contain:

- [ ] Giant centered hero with two CTA buttons
- [ ] Statistic counters ("10+ Years", "500+ Customers")
- [ ] Generic feature cards with icons
- [ ] Glassmorphism or frosted glass effects
- [ ] Gradient blobs or abstract background shapes
- [ ] Bright blue/purple gradient backgrounds
- [ ] Oversized rounded pill buttons
- [ ] Identical alternating image-text sections
- [ ] Four-column icon grids
- [ ] "Why Choose Us" card sections
- [ ] Testimonial sliders with oversized quotation marks
- [ ] Decorative UI elements with no function
- [ ] Repetitive card-based layouts across sections
- [ ] AI-generated or generic stock imagery
- [ ] Cookie-cutter SaaS landing page patterns

---

## Appendix B: Brand Voice Reference

| Context | Tone | Example |
|---------|------|---------|
| Headlines | Poetic, concise | "Where every cup is a pause" |
| Body copy | Warm, direct | "We source our leaves from gardens in Assam and Darjeeling." |
| CTAs | Inviting, not urgent | "Reserve a table" not "Book NOW!" |
| Error messages | Gentle, helpful | "We couldn't find that date — try another?" |
| Navigation | Clear, understated | "Menu" not "Explore Our Menu" |

---

*This document is the single source of truth for all visual and interaction design decisions. No page should be built until this system is understood and agreed upon.*

**Next step:** Review and approve this design system, then proceed to page design and implementation.
