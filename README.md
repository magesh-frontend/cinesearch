# CineSearch

A simple movie search application built with React.

This project allows users to search for movies and view movie information using the OMDb API.

## Live Demo

Try the application here: 
  https://cinesearch-movie-app-zo85.vercel.app

## Features

- Search for movies by name
- View movie posters
- Display movie details
- View movie description and plot
- View director and actors
- Display IMDb ratings
- Get movie information using API

## Built with

- React
- JavaScript
- HTML
- CSS
- Vite
- OMDb API

## Run locally

1. Install Node.js.
2. Clone or download this repository.
3. Open the project folder in VS Code.
4. Open the terminal.
5. Run:

```bash
npm install
npm run dev
```

The app will open at the local URL shown in the terminal.

## What I practised

- React function components
- `useState` for managing movie data
- `useEffect` for handling API requests
- Fetching movie data from REST API
- Using async and await
- Handling search input
- Displaying API data using `map()`
- Passing data between components using props

## Project structure

```text
cinesearch/
├── public/
├── src/
│   ├── pages/
│   │   └── MovieDetails.jsx
│   ├── services/
│   │   └── movieApi.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── package.json
└── README.md
```

## 🌐 Live Demo

👉 https://cinesearch-theta.vercel.app/

## Note

This is a learning project created while practising React and API integration. Movie information is fetched from the OMDb API.
