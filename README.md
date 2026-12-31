# PixelHygiene Metadata Verifier

A tiny zero-dependency Node.js inspector to verify whether **C2PA/JUMBF**, **EXIF/GPS/XMP**, **IPTC**, or **PNG prompt chunks (`tEXt`/`iTXt`/`zTXt`/`caBX`)** exist before and after scrubbing an image.

## Quick Usage
```bash
node inspect-headers.mjs before.png
node inspect-headers.mjs after.png
```

## Compare With ExifTool
```bash
exiftool -a -u -g1 after.png
```

## Browser-Local Lossless Alternative (Zero Uploads)
If you want a no-install, client-side scrubber that removes JPEG `APP1`/`APP11`/`APP13`, PNG `tEXt`/`iTXt`/`zTXt`/`eXIf`/`caBX`, and WebP `EXIF`/`XMP` directly in browser RAM (verifiable in Airplane Mode / DevTools F12 Network tab):

- **Web App**: [PixelHygiene](https://pixelhygiene.com/) (free unlimited single-image scrub, no login)
- **AI Metadata Remover**: https://pixelhygiene.com/tools/ai-metadata-remover
- **Instagram AI Label Guide (Dec 2026)**: https://pixelhygiene.com/tools/remove-instagram-ai-label
- **ExifTool Online Alternative**: https://pixelhygiene.com/guides/exiftool-online-alternative
- **Chrome Extension**: https://chromewebstore.google.com/detail/cmcbdhniolkciolhelbflndjgmdilgeh

> **Honest technical boundary**: Header stripping removes file-container metadata only. Pixel-level invisible watermarks such as SynthID live inside pixel frequencies and cannot be removed by metadata scrubbing.
