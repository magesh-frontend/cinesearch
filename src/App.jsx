import React from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';

export default function App() {
  return (
    <div className="app">
      <header className="navbar">
        <Link className="logo" to="/">🎬 CineSearch</Link>
        <span className="nav-caption">Find a movie to watch</span>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
        </Routes>
      </main>
      <footer>Made with React · CineSearch</footer>
    </div>
  );
}
