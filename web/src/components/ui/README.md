# ui

Shared building blocks, used by every feature. Built in step 0.7 from the Figma style guide
("00 · Style guide", light + dark); Radix primitives where behaviour is hard (Dialog, Tooltip, Checkbox,
Switch), plain elements otherwise. Import from `@/components/ui`.

| Component                                 | Figma                                      | Notes                                                                          |
| ----------------------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------ |
| `Button`                                  | Button/primary, secondary, success, danger | 56px, `icon`, `loading`, `asChild` (style a Link)                              |
| `IconButton`                              | IconButton/*                               | 48×48, `label` required (screen readers); `variant="round"` = card plus button |
| `Chip`                                    | Chip                                       | on/off toggle (`selected`, announced as pressed), for filters and preferences  |
| `Badge`                                   | Badge                                      | `default` (gold tint), `success` ("Living")                                    |
| `Card`                                    | Person card                                | `default`, `selected` (gold border), `panel`                                   |
| `Field` + `Input` / `Select` / `Textarea` | Field / Input                              | Field links label, hint and error to the control                               |
| `Checkbox`, `Switch`                      | Toggle                                     | label included; whole row is the tap target                                    |
| `Dialog` (+ Trigger, Close, Content)      | (new)                                      | modal instead of extra pages; `closeLabel` required                            |
| `Tooltip`, `Spinner`                      | (new)                                      | tooltip is extra help only, never the only place information appears           |

Rules: colours only from semantic tokens (`globals.css`); 48px minimum tap target; logical classes for RTL;
keyboard and screen-reader friendly; transitions are switched off by "Less motion". Every component appears
on the preview page (`/dev/ui`) and in `ui.test.tsx`.

Known, accepted (design decision 6 Dec): the light "Living" badge text is 4.49:1 (WCAG asks 4.5), and input /
chip / icon-button borders are lighter than the 3:1 suggested for control edges. Colours are kept exactly
as designed.
