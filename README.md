# CineSearch

A beginner-friendly movie search app built with React. Search for movies and series, view posters, and open a page with more details.

## Live Demo

Try the application here: 
  https://cinesearch-movie-app-zo85.vercel.app

## Features
- Search movies and series by title
- View movie posters and release years
- Open a movie details page
- Show loading, empty and error messages
- Responsive layout for mobile and desktop

## Built With
- React
- JavaScript
- CSS
- Vite
- OMDb API
- React Router

## Run Locally
1. Download or clone this repository.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a file named `.env` in the project root.
4. Add your OMDb API key:

   ```env
   VITE_OMDB_API_KEY=your_omdb_api_key_here
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

## API Key
This project uses the OMDb API. Get a free API key from the OMDb website and add it to your `.env` file. Do not upload your private `.env` file to GitHub.

## Project Structure
```text
src/
  components/
    MovieCard.jsx
  pages/
    Home.jsx
    MovieDetails.jsx
  App.jsx
  main.jsx
  styles.css
```
