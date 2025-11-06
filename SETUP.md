# Setup Instructions

## Image Setup

To complete the prototype setup, you need to place the Patio Party image in the project directory:

1. **Save the attached "Patio Party" image** as `patio-party.png` in the project root directory:
   ```
   /Users/mladner/Documents/LaunchPad Test Fileters/patio-party.png
   ```

2. The image should be the grayscale flyer with:
   - "Patio" and "08 04" at the top
   - "Party" in script font
   - Photo of person at cafe
   - "a community co-working event" text
   - "Barnes Cafe, 1234 Cornelia St, NY" at bottom

## File Structure

```
LaunchPad Test Fileters/
├── index.html              # Main HTML file
├── styles.css              # All styling
├── script.js               # Interactivity
├── patio-party.png         # ← Place image here
├── README.md               # Documentation
├── DESIGN_SPECS.md         # Design specifications
└── SETUP.md                # This file
```

## Alternative: Using the Figma Export

If you want to export directly from Figma:

1. Open the Figma file: https://www.figma.com/design/rScLuFWP7CnuW5Yp1pU8YD/Launchpad-Frame?node-id=1-7973
2. Navigate to the canvas/document preview area
3. Select the full document (node 1:8012 - "Canvas base")
4. Right-click → Export as PNG
5. Save as `patio-party.png` in the project directory

## Testing

Once the image is in place:

1. Open `index.html` in your browser
2. You should see the Patio Party flyer in the canvas area
3. Click on any add-on card to apply color filters to the image
4. The filters will adjust the hue, saturation, and brightness based on the selected color

## Image Specifications

- **Format**: PNG (recommended) or JPG
- **Dimensions**: Approximately 560×560px (will scale to fit)
- **Aspect Ratio**: Square or portrait orientation works best
- **File Size**: Keep under 2MB for optimal loading

## Troubleshooting

**Image not showing?**
- Check the filename is exactly `patio-party.png` (lowercase)
- Verify the image is in the same directory as `index.html`
- Try opening the browser console (F12) to check for errors
- Clear browser cache and refresh (Cmd+Shift+R on Mac, Ctrl+Shift+R on Windows)

**Image looks distorted?**
- The CSS uses `object-fit: contain` to preserve aspect ratio
- For best results, use the original image from the conversation or Figma

## Current Status

✅ HTML structure updated to use `patio-party.png`
✅ CSS updated for proper image display
✅ JavaScript updated with color filter effects
⏳ Image file needs to be placed in project directory

Once you place the image file, the prototype will be fully functional!

