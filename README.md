# [BlundrBot🔗](https://blundrbot.com/)

A unique chess application that flips traditional chess on its head. Instead of playing to win, you'll face off to make the worst possible moves, challenging you like never before.

## Features

### Play Against BlundrBot

Test your chess skills against an opponent that intentionally makes suboptimal moves. Can you maintain your composure and win against an opponent that's trying to lose?

### Puzzle Mode

Sharpen your tactical awareness by solving chess puzzles where the goal is to find the worst possible move in a given position. Each puzzle includes detailed explanations of why specific moves are particularly bad, helping you understand common chess mistakes.

## Getting Started

### Prerequisites

- Node.js
- npm or yarn

### Installation

1. Clone the repository

2. Install frontend dependencies:

   ```bash
   cd client
   npm install
   ```

### Running the Application

1. Start the development server:

   ```bash
   cd client
   npm run dev
   ```

2. Open your browser and navigate to `http://localhost:3000`

## Project Structure

- `/client` - React application, including the bot (`src/lib/worstMove.js`)
- `/server` - Old FastAPI version of the bot, no longer used by the site

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
