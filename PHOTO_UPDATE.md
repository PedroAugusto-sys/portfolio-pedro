# Photo Update Instructions

## Current Status
The profile photo needs to be replaced with Pedro's LinkedIn photo (400x400 PNG).

## Steps to Complete:

1. **Source Image**: Pedro's LinkedIn profile photo (400x400 PNG)
2. **Target Location**: `/workspace/public/images/face.png` or `/workspace/public/images/face.webp`
3. **Current Implementation**: About section uses `/images/face.png`

## Optimization Recommended:
```bash
# If you have the source image, convert to WebP for better performance:
# Using Sharp (Node.js):
npx sharp-cli --input linkedin-photo.png --output public/images/face.webp --webp quality=85 --resize 400x400

# Or using cwebp:
cwebp -q 85 -resize 400 400 linkedin-photo.png -o public/images/face.webp
```

## Update Required in Code:
If converting to WebP, update `src/components/Sections/About.tsx`:
```typescript
<img
  src="/images/face.webp"  // Changed from face.png
  alt="Pedro Augusto - Engenheiro de Software"
  className="w-full h-full object-cover grayscale"
/>
```

## Image Specifications:
- **Format**: WebP (recommended) or PNG
- **Size**: 400x400px (or higher resolution, will be CSS-constrained)
- **Quality**: 85% (WebP) or high (PNG)
- **Processing**: Grayscale filter applied via CSS

## Current Design:
The photo appears in a rounded rectangle (rounded-2xl) with grayscale filter and border.
