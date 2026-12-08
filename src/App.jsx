
import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import MovieListPage from './pages/MovieListPage';
import MovieDetailsPage from './pages/MovieDetailsPage';

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<MovieListPage type="popular" />}
        />

        <Route
          path="/top-rated"
          element={<MovieListPage type="top_rated" />}
        />

        <Route
          path="/upcoming"
          element={<MovieListPage type="upcoming" />}
        />

        <Route
          path="/search"
          element={<MovieListPage type="search" />}
        />

        <Route
          path="/movie/:id"
          element={<MovieDetailsPage />}
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>

      <footer className="site-footer">
        Made for movie lovers · Movie data provided by TMDB
      </footer>
    </>
  );
}
