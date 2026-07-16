# Aurora

Landing page for Aurora, the AI-powered Lifestyle Operating System. Built with Vite + React.

## Run

```bash
npm install
npm run dev
```

Opens on http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Structure

```
src/
  App.jsx              # section composition
  index.css            # all styles + design tokens
  main.jsx             # React entry
  components/
    OMark.jsx          # the glowing "O" logo mark
    Nav.jsx
    Hero.jsx           # cinematic orb hero
    Manifesto.jsx
    Pillars.jsx        # Understand / Anticipate / Act
    Concierge.jsx      # chat demo with reasoning
    Editorial.jsx      # weekly journal spotlight
    Domains.jsx
    Membership.jsx     # three tiers
    Invitation.jsx     # email capture
    Footer.jsx
```

Design tokens (color, spacing, type) live at the top of `src/index.css` as CSS custom properties.
