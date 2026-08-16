LIVE LINK------->>>https://puzzle-solving-game-one.vercel.app/
# Puzzle-Solving-Game

An interactive web-based puzzle game built using **HTML, CSS, and JavaScript**. Players navigate through a dynamically generated maze from the **Start** position to the **Destination**. Every move requires answering a randomly selected Computer Science question correctly, making the game both educational and engaging.

---

## Features

*  Interactive 5×5 puzzle maze
*  Random maze generation for every new game
*  BFS (Breadth-First Search) path validation to ensure every maze is solvable
*  Quiz-based movement system
*  Random questions from:

* Computer Networks
* DBMS
* Operating Systems
* OOP
* DSA
* Java
* Spring Boot
*  Keyboard navigation using Arrow Keys
*  Wall and boundary collision detection
*  Live score tracking

* Total Moves
* Correct Answers
* Wrong Answers
* Automatic game reset after puzzle completion

---

##  Technologies Used

* HTML5
* CSS3
* JavaScript (ES6)
* DOM Manipulation
* CSS Grid
* Event Handling
* Breadth-First Search (BFS)

---

##  Project Structure

```text
PuzzleGame/
│── index.html
│── style.css
│── script.js
│── questions.js
```

---

##  How to Play

1. Open the game in your browser.
2. Use the **Arrow Keys** to move.
3. Before every move, answer the displayed quiz question.
4. A correct answer allows the move.
5. An incorrect answer blocks the move.
6. Reach the destination to complete the puzzle.
7. A new random solvable maze is generated automatically.

---

## Algorithms Used

### Breadth-First Search (BFS)

After generating a random maze, the application uses **Breadth-First Search (BFS)** to verify that a valid path exists between the start and destination. If no path exists, a new maze is generated automatically. This ensures every puzzle is playable.

---


## Future Enhancements

* Multiple difficulty levels
* Larger maze sizes (8×8, 10×10)
* Timer and leaderboard
* Sound effects and animations
* Multiple quiz categories
* User authentication and score history
* Mobile-friendly controls

---

## 👨‍💻 Author

**Jayaprakash Mannala**

Developed as a learning project to strengthen JavaScript fundamentals while applying data structures and algorithms in a real-world interactive application.
