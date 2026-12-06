# ui

Shared building blocks, used by every feature. shadcn/ui copies (Radix primitives) restyled with the brand tokens.

- Variants with `class-variance-authority`: one `Button` with `variant` (primary, secondary, outline, text,
  danger) and `size` props, not separate button components. Same idea for Badge, Card, Input.
- Planned: Button, IconButton, Input, Textarea, Select, Checkbox, Switch, Card, Dialog, Badge, Tooltip, Spinner, Menu, Tabs.
- Every component: 48px minimum tap target, RTL-safe (logical classes), keyboard and screen-reader friendly,
  respects "Less motion", works in light and dark.
- Colours come from tokens in `src/styles/globals.css` only. Built in step 0.7 from the Figma style guide.
