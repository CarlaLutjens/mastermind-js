# Mastermind Game 🎮

For the final project of *The Origins III: JavaScript* course, we were given three suggested options:  
- View the Weather With HTML, CSS, & JavaScript  
- Build a Flappy Bird Clone With Phaser  
- Build a Pomodoro App with HTML, CSS, JavaScript  

Instead of choosing one of these, I decided to create my own project from scratch and replicate the classic game **Mastermind**.

---

## 🎨 What I Learned / Challenges

### CSS
1. Using **classes** improves maintainability. IDs are fine but should be reserved for unique cases, often when connecting with JavaScript.  
2. Remember the importance of **specificity**: ID selectors override class selectors.  
3. Applying **multiple classes** to a single element reduces lines of code and improves structure and maintainability.  
4. Leveraging the **`data-color` attribute** is useful for handling dynamic styling.  
5. Styles applied later can override previous class styles (cascading order).  

### JavaScript
1. How to connect JavaScript to HTML and assign classes dynamically.  
2. Managing classes with `classList.add()` and `classList.remove()` is much cleaner and more reliable than manually editing styles.  
3. In my `restart` function, using `array = []` caused reference and memory issues. Switching to `array.length = 0` fixed this.  
4. Accidentally redefining a global variable inside a local scope (with `let` or `const`) can cause errors — scope management matters.  
5. **Event listeners** are the backbone of user interaction in the browser.  
6. Learned how to pass variables from JavaScript to CSS using `document.documentElement.style.setProperty()`, which allowed me to make a dynamic game board based on the number of tries.  
7. Practiced mapping with objects and using `Object.keys()` to get an object’s length.  

---

## 🚀 How to Play

- The goal is to guess the secret color sequence.  
- After each guess:  
  - **Black markers** indicate a color is in the right position.  
  - **White markers** indicate a color is correct but in the wrong position.  
- Keep guessing until you crack the code or run out of tries!  

---

## 🛠️ How to Run the Project

1. Clone the repository:  
   ```bash
   git clone https://github.com/your-username/mastermind-game.git

2. Open the project folder.

3. Simply open index.html in your browser.
- No additional dependencies are required.

## 📌 Possible Improvements

- Add a **configuration menu** so players can choose the number of tries and difficulty level dynamically instead of using constants.  
- Improve the **layout and responsiveness** for different screen sizes (desktop, tablet, mobile).  
- Add **animations or transitions** when placing pegs or showing feedback markers to enhance user experience.  
- Improve **variable naming and code structure** for clarity and maintainability.  
- Add **game modes** (e.g., timed mode, multiplayer mode).  
- Implement a **score system** to track performance over multiple games.  
- Add **sound effects** or visual feedback when making a correct/incorrect guess.  
- Include a **dark mode / theme toggle** for accessibility and style.  

---

## ❓ Open Questions

- Is there a better way to build a dynamic game board **without hardcoding values** (e.g., relying more on CSS Grid or flexbox instead of inline styles)?  
- What would be the best approach to **save game state** so a player can refresh the page and continue where they left off?  

