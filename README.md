# 🎯 Quiz App - Pure HTML, CSS & JavaScript

A beautiful, modern quiz application built with vanilla HTML, CSS, and JavaScript. No frameworks, no backend - just pure frontend magic!

## ✨ Features

- **Username Persistence**: Username is saved in localStorage and persists after page refresh
- **Random Questions**: Selects 10 random questions from a pool of 30 questions
- **Randomized Options**: Options are shuffled for each question
- **Instant Feedback**: Beautiful red/green animations for wrong/correct answers
- **Real-time Scoreboard**: Score and profile displayed in the top-right corner
- **Progress Indicator**: Shows current question number and progress bar
- **Results Screen**: Displays total score, correct answers count, and accuracy percentage
- **High Score Tracking**: Tracks and displays your best score
- **Glassmorphism Design**: Modern blurred glass effect with beautiful gradients
- **Fully Responsive**: Works perfectly on desktop, tablet, and mobile devices

## 🎨 Design Features

- **Glassmorphism UI**: Beautiful frosted glass effect with backdrop blur
- **Smooth Animations**: 
  - Green flash animation for correct answers
  - Red shake animation for wrong answers
  - Smooth transitions and hover effects
- **Gradient Background**: Stunning gradient background with animated particles
- **Modern Typography**: Clean, readable fonts with proper hierarchy
- **Responsive Layout**: Adapts beautifully to all screen sizes

## 🚀 Getting Started

### Simple Setup

1. **Clone or download** this repository
2. **Open `index.html`** in your web browser
3. **That's it!** No installation, no build process, no dependencies

### Or Use a Local Server

For the best experience (especially if testing localStorage), use a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## 📖 How to Use

1. **Enter Your Name**: Type your username and click "Start Quiz"
2. **Answer Questions**: Click on one of the four options (A, B, C, or D)
3. **Get Feedback**: 
   - ✅ Green flash = Correct answer
   - ❌ Red shake = Wrong answer (correct answer will be highlighted)
4. **Track Progress**: Watch your score update in real-time in the top-right corner
5. **View Results**: After 10 questions, see your final score, accuracy, and high score
6. **Restart**: Click "Restart Quiz" to take another quiz (keeps your username)

## 🎮 Game Mechanics

- **Scoring**: Each correct answer = 10 points
- **Question Pool**: 30 questions total, 10 randomly selected per quiz
- **Option Randomization**: Options are shuffled for each question
- **Auto-Advance**: Automatically moves to next question after 1.5 seconds
- **High Score**: Your best score is saved and displayed

## 📁 File Structure

```
quiz-app/
├── index.html      # Main HTML structure
├── styles.css      # All styling and animations
├── script.js       # Application logic and question data
└── README.md       # This file
```

## 🎯 Question Categories

The quiz includes questions from various categories:
- Geography
- Science
- History
- Mathematics
- Technology
- Literature
- General Knowledge

## 💾 Data Storage

The app uses **localStorage** to persist:
- **Username**: Saved so you don't have to re-enter it
- **High Score**: Your best score is tracked across sessions

## 🎨 Customization

### Change Number of Questions

In `script.js`, modify the `getRandomQuestions()` call:
```javascript
currentQuestions = getRandomQuestions(10); // Change 10 to desired number
```

### Add More Questions

Simply add more question objects to the `questions` array in `script.js`:
```javascript
{question: "Your question?", options: ["A", "B", "C", "D"], answer: "Correct Answer"}
```

### Customize Colors

Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #6366f1;
    --success-color: #10b981;
    --error-color: #ef4444;
    /* ... */
}
```

## 🌐 Browser Compatibility

Works on all modern browsers:
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Opera (latest)

## 📱 Responsive Design

The app is fully responsive and optimized for:
- 📱 Mobile phones (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)
- 🖥️ Large screens (1920px+)

## 🐛 Troubleshooting

**localStorage not working?**
- Make sure you're not in private/incognito mode
- Use a local server instead of opening file directly

**Animations not smooth?**
- Check browser compatibility
- Ensure hardware acceleration is enabled

**Questions not random?**
- Refresh the page to get a new random set
- Each quiz session gets different questions

## 📄 License

This project is open source and available for educational purposes.

## 🎉 Enjoy!

Have fun testing your knowledge! Try to beat your high score! 🏆

