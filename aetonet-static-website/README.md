# AETONET Static Website

A polished multi-page corporate website built with plain HTML, CSS, and JavaScript.

## Structure

```text
aetonet-static-website/
├── index.html
├── about.html
├── services.html
├── contact.html
├── components/
│   ├── header.html
│   └── footer.html
├── blog/
│   ├── index.html
│   ├── the-future-of-ai.html
│   └── cloud-migration.html
└── assets/
    ├── css/
    │   ├── main.css
    │   ├── animations.css
    │   ├── forms.css
    │   ├── components/
    │   │   ├── header.css
    │   │   └── footer.css
    │   └── pages/
    │       ├── home.css
    │       ├── about.css
    │       ├── services.css
    │       ├── contact.css
    │       ├── blog.css
    │       └── post.css
    ├── js/
    │   ├── main.js
    │   ├── form.js
    │   ├── components/components.js
    │   └── pages/services.js
    └── images/
```

## Run the website

The shared header and footer are loaded with JavaScript `fetch()`. Open the site
through a local server rather than double-clicking the HTML files.

### Python

```bash
python -m http.server 8000
```

On Windows, this may also work:

```bash
py -m http.server 8000
```

Open:

```text
http://localhost:8000
```

### VS Code

Install **Live Server**, right-click `index.html`, and choose **Open with Live Server**.

## Formspree

In `contact.html`, replace:

```html
https://formspree.io/f/YOUR_FORM_ID
```

with the real endpoint from Formspree.

## Replace before launch

- Company email, phone, address, and social links
- Team names, biographies, and photographs
- Sample history milestones
- Legal page links
- Formspree ID
- Approved client work and testimonials
- Any unvalidated business claims
- Production analytics, SEO, and consent tools

## Architecture notes

- Header and footer HTML are separate reusable components.
- Header and footer have their own CSS files.
- Every page type has its own CSS file.
- Page-specific JavaScript is separated where needed.
- Animations respect `prefers-reduced-motion`.
- The mobile menu and FAQ use accessible ARIA attributes.
- The contact form includes client-side validation and Formspree handling.


## Change the entire website color palette

All editable website colors are controlled from one parent file:

```text
assets/css/theme.css
```

The most important variables are at the top of that file:

```css
--brand-dark: #373644;
--brand-dark-soft: #41404f;
--brand-coral: #f15e39;
--brand-coral-light: #f58759;
--brand-cream: #faf6f3;
--brand-gray: #606060;
```

Change those values first. The header, footer, buttons, cards, text gradients,
background lighting, form controls, and page decorations inherit the palette.

When changing a main hex color, also update its matching RGB variable in the
same file. RGB variables are used for transparent shades:

```css
--primary-rgb: 241 94 57;
--secondary-rgb: 245 135 89;
--bg-rgb: 55 54 68;
```

The supplied logo screenshot is included for reference at:

```text
assets/images/aetonet-logo-reference.png
```
