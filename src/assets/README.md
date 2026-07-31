# Doable vector asset system

All assets use a `0 0 24 24` viewBox, solid fills, rounded line caps, rounded joins, and a default 1.8-unit stroke. Source SVGs intentionally omit fixed root width and height values so they remain editable and responsive.

## Reference palette

| Token | Hex | Use |
| --- | --- | --- |
| Cream | `#FFF7EC` | Screen canvas and light surfaces |
| Ink | `#13231B` | Type, outlines, and icon strokes |
| Pink | `#F49BC1` | Primary actions and editorial highlights |
| Orange | `#F47A20` | Dooey and food-task artwork |
| Lavender | `#B9A3EA` | Belle, crew, and tutoring surfaces |
| Green | `#5E9B72` | Impact, navigation, flags, and hills |
| Light green | `#A9D5B2` | Community and environment surfaces |
| Yellow | `#F7D65B` | Best-match, sun, and emphasis accents |
| White | `#FFFFFF` | Icon wells and contrast details |

The runtime equivalent is [`palette.ts`](./palette.ts). App code renders the same geometry through the typed `Icon` component so icons work consistently in native Expo and on web.
