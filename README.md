# Split-Flap Display Simulator

A web-based split-flap display simulator with configurable characters and animations.

## Project Structure

- `index.html` - Main HTML file
- `styles.css` - All CSS styles
- `splitflap.js` - Main application logic (SplitFlapBoard class)
- `config.js` - Configuration (timing, characters, demo text)

## Features

- Full ASCII character support (upper/lowercase)
- Color indicator emojis (🟩🟦🟥🟨🟪🟫⬛⬜🔴🔵🟢🟡🟠🟣)
- Extended emoji set (✈️🧳🕒⭐☀️🌧️🙂😄😅😎🚆🚗🚌🏠🏢🏭📱💻📺🎵🎮⚽🏀🎾🍕🍔☕🍺🎂🎁❤️👍)
- Configurable animation timing
- Black/white themes
- Responsive grid layout
- GIF export recording

## Configuration

Edit `config.js` to modify:
- `timing` - Animation speeds (flipDuration, flipDelay, cellStagger)
- `board` - Default dimensions and theme
- `wheel` - Character sequence for rotation
- `demo` - Demo text lines

## Usage

Open `index.html` in a web browser.
- Use Ctrl+Enter in the text area to update the display
- Click "Record GIF" to capture animation, click again to stop and download
