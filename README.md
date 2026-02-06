# Sudoku Game 🎮

A modern, interactive Sudoku game with three difficulty levels, real-time validation, hints, and timer functionality. Built with vanilla HTML, CSS, and JavaScript.

## Features ✨

- **Multi-page Layout**: Welcome screen → Difficulty selection → Game interface
- **Three Difficulty Levels**: Easy, Medium, and Hard
- **Dynamic Puzzle Generation**: Each game generates a unique, solvable Sudoku puzzle
- **Real-time Validation**: Instant feedback for duplicate numbers in rows, columns, and 3×3 boxes
- **Interactive Features**:
  - ✅ Check Solution with hints
  - 🔄 Reset game to initial state
  - ✨ Generate new puzzles
  - 📖 Show complete solution (with confirmation)
  - ⏱️ Timer to track completion time
- **Beautiful UI**: Glassmorphism design with animated gradients and smooth transitions
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## File Structure 📁

```
sudo/
├── index.html       # Welcome page
├── levels.html      # Difficulty selection
├── game.html        # Main game interface
├── styles.css       # All styling and animations
├── game.js          # Game logic and algorithms
└── README.md        # This file
```

## How to Play 🎯

1. Open `index.html` in your browser
2. Click "Yes, Let's Play!" to start
3. Select your difficulty level (Easy, Medium, or Hard)
4. Fill in the empty cells with numbers 1-9
5. Use the control buttons:
   - **Check Solution**: Validates your current progress and provides hints
   - **Reset**: Clears all your inputs and returns to the initial puzzle
   - **New Game**: Generates a brand new puzzle at the current difficulty
   - **Show Solution**: Reveals the complete solution (with confirmation)
   - **Check Complete**: Validates the entire board when you think you're done
6. Complete the puzzle to see your completion time!

## Deployment Instructions 🚀

### Option 1: GitHub Pages (Recommended - Free & Simple)

1. **Create a GitHub repository**:
   ```bash
   cd /Users/kgopikavikas/Desktop/sudo
   git init
   git add .
   git commit -m "Initial commit: Sudoku game"
   ```

2. **Push to GitHub**:
   ```bash
   # Create a new repository on GitHub first, then:
   git remote add origin https://github.com/YOUR_USERNAME/sudoku-game.git
   git branch -M main
   git push -u origin main
   ```

3. **Enable GitHub Pages**:
   - Go to your repository on GitHub
   - Click "Settings" → "Pages"
   - Under "Source", select "main" branch
   - Click "Save"
   - Your site will be live at: `https://YOUR_USERNAME.github.io/sudoku-game/`

### Option 2: Netlify (Drag & Drop)

1. **Visit Netlify**: Go to [netlify.com](https://www.netlify.com/)
2. **Sign up/Login**: Create a free account or log in
3. **Deploy**:
   - Click "Add new site" → "Deploy manually"
   - Drag and drop the `sudo` folder
   - Your site will be live instantly with a random URL
4. **Custom Domain** (Optional): You can change the URL in Site settings

### Option 3: Vercel (Git Integration)

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Deploy**:
   ```bash
   cd /Users/kgopikavikas/Desktop/sudo
   vercel
   ```

3. **Follow the prompts**: Vercel will guide you through the deployment
4. Your site will be live with a vercel.app URL

### Option 4: Local Testing

Simply open `index.html` in your web browser:
```bash
open index.html
# or
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Technical Details 🔧

### Sudoku Generation Algorithm
- Uses backtracking algorithm to generate complete valid Sudoku boards
- Removes cells based on difficulty level:
  - Easy: 35-40 cells removed
  - Medium: 41-50 cells removed
  - Hard: 51-60 cells removed
- Ensures each puzzle has a unique solution

### Validation Logic
- Real-time duplicate checking in rows, columns, and 3×3 boxes
- Visual feedback with red borders for invalid entries
- Comprehensive hint system for incorrect cells

### Design Highlights
- **Color Palette**: Purple-blue gradients with pink accents
- **Animations**: Floating background orbs, button hover effects, modal transitions
- **Typography**: Poppins font family from Google Fonts
- **Effects**: Glassmorphism with backdrop-blur and transparency

## Browser Compatibility 🌐

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Responsive design

## Credits 👨‍💻

Created with ❤️ using vanilla HTML, CSS, and JavaScript.

## License 📄

Free to use for educational and personal projects.
