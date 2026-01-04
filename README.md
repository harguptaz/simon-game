
****README****

Simon Game 🎮
A web-based version of the classic memory game Simon, built using HTML5, CSS3, JavaScript, and jQuery. The game challenges players to remember an ever-increasing sequence of colors and sounds.

🚀 How to Play
Start: Press any key on your keyboard to begin the game.

Watch: The game will highlight a random button (Flash + Sound).

Repeat: Click the buttons in the exact same sequence.

Advance: Every time you complete a sequence correctly, you move to the next level and the sequence gets longer.

Game Over: If you click the wrong button, the game ends. Press any key to restart!

🛠️ Tech Stack
HTML5 - Structure

CSS3 - Styling and Animations

JavaScript (ES6) - Game Logic

jQuery - DOM Manipulation and Event Handling

🧠 Key Logic Implemented
This project involves several core programming concepts:

State Management: Using booleans and arrays to track game progress and user input.

Sequence Generation: Creating random patterns using Math.random().

Dynamic UI: Using jQuery to update levels and trigger visual animations (fadeIn, fadeOut, addClass).

Asynchronous Logic: Utilizing setTimeout to manage the timing between sequences and animations.

Pattern Validation: A custom algorithm to compare the user's input array against the game's pattern array in real-time.

📂 Project Structure

├── index.html       # Main HTML structure
├── styles.css       # Game styling and "pressed/game-over" effects
├── index.js         # Core Game Logic (jQuery)
└── sounds/          # MP3 audio files for each color and game-over


🔧 Installation & Setup
1. Clone the repository:
git clone https://github.com/harguptaz/simon-game.git

2. Open index.html in your favourite browser (or use VS Code Live Server).

👨‍💻 Author
Your Name * GitHub: @harguptaz

LinkedIn: Harshal Gupta