# Aurelia Alpine Stays — Image Generation Guide

## Style System

All images must share a consistent visual language:

- **Aesthetic:** Warm, cinematic alpine luxury. Quiet and refined, never busy.
- **Color palette:** Warm creams (#F7F3EA), deep forest greens (#1F3A33), warm golds (#B98B5D), soft whites, muted wood tones. Avoid cool blues or saturated colors.
- **Lighting:** Soft, natural light. Golden hour or overcast winter light. Warm interior lighting with gentle shadows. No harsh flash or studio lighting.
- **Mood:** Calm, inviting, premium. The feeling of stepping into a warm lodge from the cold.
- **Style:** Photorealistic with a slight editorial quality. Think Architectural Digest meets boutique hotel marketing. Not stock photo generic — every image should feel curated and specific.
- **Texture emphasis:** Wool, wood grain, stone, linen, frosted glass, candlelight, snow.
- **People:** None. Empty spaces that invite the viewer in.
- **Aspect ratios:**
  - **Hero / full-bleed:** 16:9 (1920×1080)
  - **Room gallery:** 16:10 (1920×1200)
  - **Location cards:** 4:3 (1600×1200)
  - **Thumbnail / secondary:** 4:3 (800×600)

---

## Image Prompts

### 1. `hero-alpine-hotel.svg` — Hero + Zermatt Location Card

**Used as:** Homepage hero background (full-width, full-viewport), Zermatt hotel location card thumbnail
**Output size:** 1920×1080 (16:9)

> A luxury alpine hotel exterior at golden hour in winter. Warm light glowing from tall windows of a refined timber-and-stone mountain lodge. Snow-covered roof and surrounding peaks. A quiet path leading to the entrance, lined with soft warm lanterns. Pine trees dusted with fresh snow. The Matterhorn faintly visible in the distant background through light clouds. Warm cream and deep green tones. Cinematic composition, architectural photography style. No people, no text, no logos.

---

### 2. `alpine-king-room.svg` — Alpine King Room + Mountain Loft + Nordic Twin

**Used as:** Primary gallery image for Alpine King Room (Zermatt), Mountain Loft Room (Innsbruck), Nordic Twin Room (Innsbruck). Also secondary image for Wellness Terrace Room.
**Output size:** 1920×1200 (16:10)

> A serene king bedroom in a boutique alpine hotel. A large bed with crisp white linen and a soft wool throw in muted sage green. Warm wooden headboard against a cream plaster wall. A single bedside lamp casting a warm golden glow. A window on the left showing a soft-focus snowy mountain view. Minimalist design — a small vase with a dried branch on the nightstand. Warm wood flooring. Clean, calm, editorial interior photography. No people, no text.

---

### 3. `snow-view-suite.svg` — Snow View Suite + Fireside Junior Suite + Family Chalet

**Used as:** Primary gallery image for Snow View Suite (Zermatt), Fireside Junior Suite (Chamonix), Family Chalet Studio (Zermatt). Also secondary image for Glacier View Premium Suite and Wellness Terrace Room.
**Output size:** 1920×1200 (16:10)

> A spacious alpine suite living area with panoramic mountain views through floor-to-ceiling windows. A comfortable seating area with two linen armchairs and a wool rug facing the view. A small stone fireplace on the right wall with a gentle flame. Warm wood paneling on the lower half of the walls, cream plaster above. Soft natural light flooding in. A subtle arrangement of books and a ceramic vase on a low wooden table. Snowy peaks visible through the window. Warm, luxurious, quiet atmosphere. No people, no text.

---

### 4. `fireplace-lounge.svg` — Fireside Junior Suite Secondary + Innsbruck Location Card

**Used as:** Secondary gallery image for Alpine King Room and Fireside Junior Suite. Primary image for Innsbruck hotel location card.
**Output size:** 1920×1200 (16:10)

> An intimate hotel lounge corner with a stone fireplace as the focal point. A warm fire burning softly. Two cozy armchairs in warm taupe fabric flanking the fireplace. A small round side table between them with two ceramic mugs. Warm wooden ceiling beams above. A soft wool rug on the floor. Candlelight on the mantelpiece. Through a window, soft-focus snowy rooftops and mountains. Warm amber and cream tones. Inviting, quiet, premium atmosphere. No people, no text.

---

### 5. `wellness-spa.svg` — Wellness Spa + Chamonix Location Card

**Used as:** Secondary gallery image for Snow View Suite and Glacier View Premium Suite. Primary image for Chamonix hotel location card. Primary image for Wellness Terrace Room.
**Output size:** 1920×1200 (16:10)

> A tranquil hotel spa and wellness area. A heated indoor pool with still, reflective water. Warm ambient lighting from recessed ceiling fixtures. Natural stone walls and warm wood accents. A row of smooth river stones along the pool edge. Soft white towels neatly folded on a wooden bench. A large window showing a blurred snowy forest beyond. Steam gently rising from the water surface. Warm, meditative, luxurious. Cream and stone tones with soft gold lighting. No people, no text.

---

### 6. `mountain-breakfast.svg` — Mountain Breakfast (currently unused, available for future)

**Used as:** Available for amenity sections, blog posts, or breakfast-related content
**Output size:** 1920×1200 (16:10)

> A beautifully arranged alpine breakfast spread on a rustic wooden table near a window with mountain views. Fresh bread, local cheese, fruit, honey in a ceramic jar, coffee in a warm-toned cup. Linen napkin, simple ceramic plates. Soft morning light streaming through the window. Snowy mountain peaks visible in the background through sheer curtains. Warm, inviting, editorial food photography. Cream, wood, and gold tones. No people, no text.

---

## Additional Prompts (recommended for future rooms)

### 7. `glacier-view-suite.svg` — Glacier View Premium Suite

**Used as:** Primary gallery image for Glacier View Premium Suite (Chamonix)
**Output size:** 1920×1200 (16:10)

> A premium alpine suite with dramatic glacier views through expansive windows. A king bed with luxury white bedding and a dark green velvet throw. A separate living area visible with a modern sofa and a stone accent wall. The dominant feature is the breathtaking mountain and glacier view through floor-to-ceiling glass. Warm interior lighting contrasting with the cool blue-white of the snow outside. High-end architectural interior photography. Clean lines, warm wood, minimal decor. No people, no text.

---

### 8. `family-chalet.svg` — Family Chalet Studio

**Used as:** Primary gallery image for Family Chalet Studio (Zermatt)
**Output size:** 1920×1200 (16:10)

> A warm family-friendly alpine studio with flexible sleeping arrangements. A king bed in the main area and a cozy sofa bed nook to the side, separated by a wooden partition. Children's wooden toys neatly arranged on a low shelf. Warm wood floors with a soft rug. A window showing snow-covered pine trees. Warm, welcoming, practical luxury. Soft lighting, cream and natural wood tones. Storage baskets and a small desk area visible. No people, no text.

---

### 9. `terrace-room.svg` — Wellness Terrace Room

**Used as:** Primary gallery image for Wellness Terrace Room (Chamonix)
**Output size:** 1920×1200 (16:10)

> A peaceful hotel room with a private terrace. A queen bed with white linen and a soft grey throw. A glass door opening to a small wooden terrace with two chairs, overlooking a snowy garden and distant mountains. Inside, spa-inspired minimal design — soft grey tones, natural wood, a single orchid on the nightstand. Warm recessed lighting. The terrace door lets in soft winter light. Calm, restorative, refined. No people, no text.

---

## File Naming Convention

Use lowercase, hyphenated names matching the room/hotel IDs:

| File Name | Used For |
|-----------|----------|
| `hero-alpine-hotel.svg` | Homepage hero, Zermatt location card |
| `alpine-king-room.svg` | King rooms, loft rooms, twin rooms |
| `snow-view-suite.svg` | Suites with mountain views |
| `fireplace-lounge.svg` | Fireplace rooms, Innsbruck location card |
| `wellness-spa.svg` | Spa/wellness rooms, Chamonix location card |
| `mountain-breakfast.svg` | Breakfast/amenity content |

## Format

Save as **WebP** for production (smaller file size, better quality). Keep SVG placeholders as fallbacks. Target file sizes:

- Hero: 200–400 KB
- Gallery images: 150–300 KB
- Card thumbnails: 80–150 KB
