# CineSearch 🎬

A beginner-friendly movie search application built using React.js and the OMDb API. Users can search for movies and TV series, explore movie posters, and view detailed movie information.

## 🌐 Live Demo

[View CineSearch Live](https://cinesearch-theta.vercel.app/)

## ✨ Features

- Search movies and TV series by title.
- Display movie posters and release years.
- View detailed movie information.
- Display movie ratings, plot, director, and actors.
- Navigate between the home page and movie details page.
- Show loading, empty, and error messages.
- Responsive layout for desktop and mobile devices.

## 🛠️ Technologies Used

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- React Router
- OMDb API

## 📂 Project Structure

```text
CineSearch/
├── src/
│   ├── components/
│   │   └── MovieCard.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── MovieDetails.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## 🚀 Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/magesh-frontend/cinesearch.git
```

### 2. Open the project folder

```bash
cd cinesearch
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure the API key

Create a `.env` file in the project root and add your OMDb API key:

```env
VITE_OMDB_API_KEY=your_omdb_api_key_here
```

Get an API key from the OMDb website:

[https://www.omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx)

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 🔑 Environment Variables

This project uses the OMDb API to retrieve movie information.

- Store your API key in the `.env` file.
- Never upload your private `.env` file to GitHub.
- The `.env` file is excluded using `.gitignore`.

## 📚 What I Learned

- Building React functional components.
- Managing state using React Hooks.
- Fetching data from a REST API.
- Handling asynchronous JavaScript.
- Passing data between components using props.
- Implementing navigation using React Router.
- Displaying dynamic data using JavaScript.
- Handling loading and error states.

## 👨‍💻 Author

**Magesh B**

Frontend Developer | React.js

- GitHub: [https://github.com/magesh-frontend](https://github.com/magesh-frontend)
- Portfolio: [https://magesh-portfolio-swart.vercel.app/](https://magesh-portfolio-swart.vercel.app/)
