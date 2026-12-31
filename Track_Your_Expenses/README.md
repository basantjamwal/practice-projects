# Track Your Expenses

A simple expense-tracking web app built with React and Vite.

## Features

- Add expenses with a title, category, and price
- Filter expenses by category
- View the total for the visible expenses
- Edit or delete expenses from the context menu
- Switch between light and dark themes
- Required-field form validation

## Tech Stack

- React
- Vite
- Tailwind CSS
- ESLint

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Run lint checks:

```bash
npm run lint
```

## Project Structure

- `src/App.jsx` - application shell and theme state
- `src/components/Pages/Home.jsx` - expense state and page layout
- `src/components/Form.jsx` - add/edit expense form
- `src/components/Table.jsx` - expense table and category filter
- `src/components/ContextMenu.jsx` - edit/delete actions
- `src/components/Header/Header.jsx` - application header and theme toggle
