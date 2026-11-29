# Wedding card draft generation

Tool: built-in OpenAI ImageGen.

Portrait native output: 1024×1536. Requested 1600×2400 was not honored by the generator. No artificial upscaling applied.
Landscape: custom composition; resized using macOS sips to exactly 1200×630.
Drafts only; no site files replaced.

## Portrait prompt

Use case: stylized-concept. Create a polished modern Arabic wedding invitation, flat finished artwork, PORTRAIT high resolution 1600x2400 (2:3). Input reference photo is identity reference only: depict the TWO PEOPLE IN THE LOWER PART, ignore the huge gazebo. Elegant refined hand-painted cartoon editorial illustration, recognizable facial proportions and smiles, not generic dolls, not caricature. Man has short black hair, clean-shaven face, cream polo and dark trousers; woman wears taupe hijab, modest long-sleeved chocolate dress. Preserve her hijab and both people's recognizable smiles and warm interaction looking at one another. Beautiful waist-up illustrated couple occupying lower 40%, subtle olive botanical curves around them. Cream textured paper #f5f0e7, deep olive #424a3d typography, sage #7c8b6f, restrained matte gold #a08453 fine lines. Premium contemporary editorial composition, generous whitespace, no ornate clutter, no gazebo, no photographic watermark. Large names in elegant Arabic Ruqaa calligraphy inspired by Aref Ruqaa, other copy in extremely readable modern Arabic similar to IBM Plex Sans Arabic. All text exact and correctly shaped RTL, centered upper 55%, balanced hierarchy, safe margins at least 8%. Text only:
"حفل الزفاف"
"مجدي وهاجر"
"الخميس ٣ ديسمبر ٢٠٢٦"
"الساعة ٦ مساءً بتوقيت المنصورة"
"قاعة الرحاب — طلخا"
"تحت كوبري السكة الحديد"
Names largest, date and venue clearly readable. No other text, no October date, no mosque or marriage-contract wording. Render a single completed portrait card edge-to-edge, no mockup, no surrounding desk.

## Landscape prompt

Create a second matching wedding invitation social sharing card with a CUSTOM WIDE LANDSCAPE composition, target exactly 1200x630 pixels, aspect ratio 40:21. First image is the original identity reference: focus on the couple at its bottom, ignore gazebo. Second image is the approved visual style reference for consistency only. Same elegant hand-painted editorial cartoon illustration, highly recognizable faces, smiles, taupe hijab, cream polo, modest chocolate long-sleeved dress. Couple portrait together on LEFT 42% of canvas, waist-up, both faces large, warm interaction looking toward one another. On RIGHT 55%, centered RTL Arabic typography with spacious readable hierarchy, all text safely inset 6% from canvas edges. Cream paper #f5f0e7, olive #424a3d and sage #7c8b6f, minimal gold #a08453 fine accents, sparse olive branches in outer corners. Maintain same facial likeness and illustration quality as reference card, but completely recompose to landscape; do NOT crop portrait card. Names largest, elegant Ruqaa-inspired lettering; readable modern Arabic body inspired by IBM Plex Sans Arabic. Exact text:
"حفل الزفاف"
"مجدي وهاجر"
"الخميس ٣ ديسمبر ٢٠٢٦"
"الساعة ٦ مساءً بتوقيت المنصورة"
"قاعة الرحاب — طلخا"
"تحت كوبري السكة الحديد"
Accurate Arabic RTL shaping, all these lines readable at social-preview size. No other text, no watermark, no gazebo, no October or mosque text. Flat final artwork edge-to-edge.

