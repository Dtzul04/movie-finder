/* This is getting hard, haha */

const apiKey = '9d30864';

document.getElementById('searchForm').addEventListener('submit', function (event) {
    event.preventDefault();
    const query = document.getElementById('searchInput').value.trim();
    if (query) {
        searchMovies(query);
    }
});

function searchMovies(query) {
    fetch(`https://www.omdbapi.com/?s=${query}&apikey=${apiKey}`)
        .then(response => response.json())
        .then(data => {
            if (data.Search) {
                displaySearchResults(data.Search);
            } else {
                displaySearchResults([]);
            }
        })
        .catch(error => console.error('Error fetching movies:', error));
}

function displaySearchResults(movies) {
    const searchResults = document.getElementById('results');
    searchResults.innerHTML = ''; 

    if (movies.length > 0) {
        movies.forEach(movie => {
            const movieCard = document.createElement('div');
            movieCard.className = 'col mb-3';
            movieCard.innerHTML = `
                <div class="card h-100">
                    <img src="${movie.Poster !== "N/A" ? movie.Poster : 'https://via.placeholder.com/150'}" class="card-img-top" alt="${movie.Title}">
                    <div class="card-body">
                        <h5 class="card-title">${movie.Title}</h5>
                        <p class="card-text">${movie.Year}</p>
                        <button class="btn btn-success" onclick="saveToFavorites('${movie.imdbID}')">Save to Favorites</button>
                    </div>
                </div>
            `;
            searchResults.appendChild(movieCard);
        });
    } else {
        searchResults.innerHTML = '<p class="text-danger">No movies found.</p>';
    }
}

function saveToFavorites(imdbID) {
    fetch(`https://www.omdbapi.com/?i=${imdbID}&apikey=${apiKey}`)
        .then(response => response.json())
        .then(movie => {
            let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
            if (!favorites.some(fav => fav.imdbID === movie.imdbID)) {
                favorites.push(movie);
            }
            localStorage.setItem('favorites', JSON.stringify(favorites));
            displayFavorites();
        })
        .catch(error => console.error('Error saving favorite:', error));
}
function displayFavorites() {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const favoritesContainer = document.getElementById('favorites');
    favoritesContainer.innerHTML = '';

    if (favorites.length > 0) {
        favorites.forEach(movie => {
            const movieCard = document.createElement('div');
            movieCard.className = 'col mb-3';
            movieCard.innerHTML = `
                <div class="card h-100">
                    <img src="${movie.Poster !== "N/A" ? movie.Poster : 'https://via.placeholder.com/150'}" class="card-img-top" alt="${movie.Title}">
                    <div class="card-body">
                        <h5 class="card-title">${movie.Title}</h5>
                        <p class="card-text">${movie.Year}</p>
                        <button class="btn btn-danger" onclick="removeFromFavorites('${movie.imdbID}')">Remove from Favorites</button>
                    </div>
                </div>
            `;
            favoritesContainer.appendChild(movieCard);
        });
    } else {
        favoritesContainer.innerHTML = '<p>No favorites added yet.</p>';
    }
}

// Remove a movie from favorites
function removeFromFavorites(imdbID) {
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    favorites = favorites.filter(movie => movie.imdbID !== imdbID);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    displayFavorites();
}

// Load favorites on page load
displayFavorites();
