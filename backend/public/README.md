# Level 5 Image

For Level 5, you need an image file with EXIF metadata containing the answer "TREASURE".

## Creating the Image

You can create this image using any image editing tool or online EXIF editor:

1. Take any image file (or use a placeholder)
2. Add EXIF metadata with the following:
   - Description: TREASURE
   - Or Comment: TREASURE
   - Or Keywords: TREASURE

## Online Tools

You can use online tools like:
- https://www.thexifer.net/
- https://exif.tools/
- Or use command line tools like `exiftool`

## Command Line Example

If you have `exiftool` installed:

```bash
exiftool -Description="TREASURE" artifact.jpg
```

## For Development

Place the image file as `artifact.jpg` in this directory (`backend/public/`).

The image will be accessible at: `http://localhost:5000/artifact.jpg`
