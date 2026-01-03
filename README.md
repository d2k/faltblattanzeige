# Split-Flap Display Simulator

A web-based split-flap display simulator with configurable characters and animations.

## Project Structure

- `index.html` - Main HTML file
- `styles.css` - All CSS styles
- `splitflap.js` - Main application logic
- `config.js` - Configuration (timing, characters, demo text)

## Features

- Full ASCII character support
- Color indicator emojis (🟩🟦🟥🟨🟪🟫⬛⬜🔴🔵🟢🟡🟠🟣)
- Extended emoji set (✈️🧳🕒⭐☀️🌧️🙂😄😅😎🚆🚗🚌🏠🏢🏭📱💻📺🎵🎮⚽🏀🎾🍕🍔☕🍺🎂🎁❤️👍)
- Configurable animation timing
- Black/white themes
- Responsive grid layout

## Configuration

Edit `config.js` to modify:
- Animation timing (flip duration, delays, stagger)
- Available characters (base, ASCII, colors, emojis)
- Board dimensions
- Demo text

## Usage

Open `index.html` in a web browser. Use Ctrl+Enter in the text area to update the display.
