# Art guide (simple shapes only)

Everything is SVG built from circles, rectangles, lines and triangles in `js/art.js`. No image files.

## Character
Circle head, square body, rectangle arms and legs. Outfit by level range:
| Levels | Stage | Body colour | Extra |
| --- | --- | --- | --- |
| 1-10 | Neighbourhood Shopkeeper | orange | none |
| 11-30 | Expanding Owner & Analyst | blue | glasses |
| 31-60 | Brand Founder & Director | dark teal | white shirt front (blazer) |
| 61-90 | Operations & Startup Leader | navy | yellow safety vest |
| 91-100 | Interim Turnaround CEO | charcoal | suit with open collar |
Expressions (mouth only): neutral, thinking, concerned, confident, empathetic.

## Backgrounds (reused for all 100 levels, set per level by `bg`)
1 Corner Shop · 2 Local Café · 3 Back-Office & Audit Room · 4 Bank & Investment Desk · 5 Wholesale Mandi & High Street · 6 Brand Studio · 7 Commercial Kitchen & Plant · 8 Logistics Hub & Cold Store · 9 Open-Plan HQ & HR Suite · 10 Corporate Boardroom.
Special moods: Level 40 overcast and rainy, Level 100 dusk. The caption bar shows the exact scene name from your art bible.

To add a background: add a function to the `BG` object in `art.js`, then use its number in `data.js`.
