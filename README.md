# 🏝 Far Away – Travel Packing List

A small packing list for your next trip, built as a **React** practice project.

![Packing list with five items, two of them packed](./screenshots/desktop-view.png)

## Features

- Add items with a quantity from 1 to 20
- Tick off items once they are packed, or delete them
- Sort by input order, description or packed status
- Clear the whole list after a confirmation
- See how many items are on the list and how much of it is packed

## Tech Stack

React 19, Vite and plain CSS. The tests use Vitest and Testing Library.

## Getting Started

You need [Node.js](https://nodejs.org/) 24 (24.15 or newer) and npm.

```bash
git clone https://github.com/Haseeb-Akram928/Travel-list.git
cd Travel-list
npm install
npm run dev
```

Then open the address shown in the terminal (usually http://localhost:5173).

| Script            | What it does                            |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Starts the development server           |
| `npm run build`   | Creates the production build in `dist/` |
| `npm run preview` | Serves the production build locally     |
| `npm run lint`    | Checks the code with ESLint             |
| `npm test`        | Runs the tests once                     |

## Project Structure

```text
src/
├── Components/
│   ├── Logo.jsx         heading
│   ├── Form.jsx         quantity, item and "Add" button
│   ├── PackingList.jsx  list, sorting and "Clear list"
│   ├── Item.jsx         a single item
│   └── Stats.jsx        summary at the bottom
├── App.jsx              state and logic
├── App.css              styles
├── App.test.jsx         tests
├── main.jsx             entry point
└── setupTests.js        test setup
```

## Limitations

The list is only kept in memory, so it is lost when the page is reloaded.
