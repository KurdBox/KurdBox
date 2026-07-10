// 1. Homepage Search Bar
try {
    const searchBox = document.getElementById("searchBox");
    const movies = document.querySelectorAll(".movie-card");
    if (searchBox) {
        searchBox.addEventListener("keyup", function () {
            const text = searchBox.value.toLowerCase();
            movies.forEach(function (movie) {
                if (movie.dataset && movie.dataset.title) {
                    const title = movie.dataset.title.toLowerCase();
                    if (title.includes(text)) {
                        movie.style.display = "block";
                    } else {
                        movie.style.display = "none";
                    }
                }
            });
        });
    }
} catch (err) {
    console.log("Searchbox error caught safely:", err);
}
// 2. Secondary Page Search Bar
try {
    const movieSearch = document.getElementById("movieSearch");
    if (movieSearch) {
        movieSearch.addEventListener("keyup", function () {
            let value = movieSearch.value.toLowerCase();
            let currentMovies = document.querySelectorAll(".movie-card");
            currentMovies.forEach(function (movie) {
                let title = movie.dataset.title;
                if (title && title.toLowerCase().includes(value)) {
                    movie.style.display = "block";
                } else {
                    movie.style.display = "none";
                }
            });
        });
    }
} catch (err) {
    console.log("MovieSearch error caught safely:", err);
}
// 3. Episode Switcher Menu (Turning Red Fix)
try {
    const episodeButtons = document.querySelectorAll('.ep-btn');
    const videoPlayer = document.getElementById('video-player');
    if (episodeButtons.length > 0 && videoPlayer) {
        episodeButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Change the video
                const newVideoSrc = this.getAttribute('data-video');
                videoPlayer.setAttribute('src', newVideoSrc);
                // Reset all buttons to default dark style using specific properties
                episodeButtons.forEach(btn => {
                    btn.style.setProperty('background', '#222', 'important');
                    btn.style.setProperty('border', '1px solid #333', 'important');
                    btn.style.setProperty('font-weight', 'normal', 'important');
                });
                // Make the clicked button RED instantly
                this.style.setProperty('background', '#e50914', 'important');
                this.style.setProperty('border', 'none', 'important');
                this.style.setProperty('font-weight', 'bold', 'important');
            });
        });
    }
} catch (err) {
    console.log("Episode switcher error caught safely:", err);
}
// --- ADMIN PANEL STORAGE CODE ---
// Listen for the form submission on admin.html
const adminForm = document.getElementById('add-movie-form');
if (adminForm) {
    adminForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Stop the page from refreshing
        // Get the values from the input boxes
        const title = document.getElementById('movie-title').value;
        const category = document.getElementById('movie-category').value;
        const image = document.getElementById('movie-image').value;
        const video = document.getElementById('movie-video').value;
        // Create a movie object
        const newMovie = { title, category, image, video };
        // Get existing movies from localStorage, or start a clean list if empty
        let movieList = JSON.parse(localStorage.getItem('cineverseMovies')) || [];
        // Add our new movie to the list
        movieList.push(newMovie);
        // Save the updated list back to browser memory
        localStorage.setItem('cineverseMovies', JSON.stringify(movieList));
        // Alert the user and clear the form
        alert(`Successfully uploaded "${title}"!`);
        adminForm.reset();
    });
}
// --- HOME PAGE DISPLAY CODE ---
document.addEventListener("DOMContentLoaded", function() {
    const savedMovies = JSON.parse(localStorage.getItem('cineverseMovies')) || [];
    // Find your actual container from line 31!
    const targetRow = document.querySelector('.movie-row');
    if (targetRow && savedMovies.length > 0) {
        savedMovies.forEach(movie => {
            const movieCard = document.createElement('div');
            movieCard.classList.add('movie-card');
            // This matches your template styling perfectly
            movieCard.setAttribute('data-title', movie.title.toLowerCase());
            movieCard.innerHTML = `
                <a href="${movie.video}">
                    <img src="${movie.image}" alt="${movie.title}">
                    <h3>${movie.title}</h3>
                    <p>New Upload</p>
                    <span>Stream</span>
                </a>
            `;
            targetRow.appendChild(movieCard);
        });
    }
});
// --- HOME PAGE DISPLAY CODE (MULTIPLE ROWS) ---
document.addEventListener("DOMContentLoaded", function() {
    const savedMovies = JSON.parse(localStorage.getItem('cineverseMovies')) || [];
    if (savedMovies.length > 0) {
        savedMovies.forEach(movie => {
            const movieCard = document.createElement('div');
            movieCard.classList.add('movie-card');
            movieCard.setAttribute('data-title', movie.title.toLowerCase());
            movieCard.innerHTML = `
                <a href="${movie.video}">
                    <img src="${movie.image}" alt="${movie.title}">
                    <h3>${movie.title}</h3>
                    <p>New Upload</p>
                    <span>Stream</span>
                </a>
            `;
            // Smart routing based on what you picked in the Admin panel!
            let targetRow;
            if (movie.category === 'trending') {
                targetRow = document.querySelector('.trending-row');
            } else if (movie.category === 'movies') {
                targetRow = document.querySelector('.movies-row');
            } else if (movie.category === 'anime') {
                targetRow = document.querySelector('.anime-row');
            }
            // Fallback: if specific row isn't found, default to the main row
            if (!targetRow) {
                targetRow = document.querySelector('.movie-row');
            }
            if (targetRow) {
                targetRow.appendChild(movieCard);
            }
        });
    }
});
// --- ADMIN CLEAR DATA FUNCTION ---
const clearBtn = document.getElementById('clearStorageBtn');
if (clearBtn) {
    clearBtn.addEventListener('click', function(e) {
        e.preventDefault(); // Stop the form from trying to submit
        // Ask for confirmation so you don't delete by mistake
        if (confirm("Are you sure you want to delete all uploaded movies?")) {
            localStorage.removeItem('cineverseMovies'); // Wipe the storage key clean
            alert("All uploaded movies have been deleted!");
            window.location.reload(); // Refresh to update the UI
        }
    });
}
// --- ADMIN MANAGE SPECIFIC MOVIES ---
document.addEventListener("DOMContentLoaded", function() {
    const listContainer = document.getElementById('adminMovieList');
    // Only run this code if we are on the admin page
    if (listContainer) {
        function displayAdminMovies() {
            const savedMovies = JSON.parse(localStorage.getItem('cineverseMovies')) || [];
            listContainer.innerHTML = ''; // Clear old list items
            if (savedMovies.length === 0) {
                listContainer.innerHTML = '<p style="color: #666;">No uploaded movies found.</p>';
                return;
            }
            savedMovies.forEach((movie, index) => {
                // Create a container row for each movie item
                const row = document.createElement('div');
                row.style = "display: flex; justify-content: space-between; align-items: center; background: #f4f4f4; padding: 10px; border-radius: 4px; border-left: 4px solid red;";       
                row.innerHTML = `
                    <div>
                        <strong style="color: #333;">${movie.title}</strong> 
                        <span style="font-size: 12px; color: #777; margin-left: 10px;">(${movie.category})</span>
                    </div>
                    <button class="delete-single-btn" data-index="${index}" style="background: red; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer;">
                        Delete
                    </button>
                `;
                listContainer.appendChild(row);
            });
            // Add click events to every single delete button
            document.querySelectorAll('.delete-single-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const movieIndex = this.getAttribute('data-index');
                    let currentMovies = JSON.parse(localStorage.getItem('cineverseMovies')) || [];
                    if (confirm(`Are you sure you want to delete "${currentMovies[movieIndex].title}"?`)) {
                        // Remove the specific item from our array array using its position index
                        currentMovies.splice(movieIndex, 1);
                        // Save the updated list back to browser memory
                        localStorage.setItem('cineverseMovies', JSON.stringify(currentMovies));
                        // Refresh the list and the page instantly
                        displayAdminMovies();
                        window.location.reload(); 
                    }
                });
            });
        }
        displayAdminMovies();
    }
});
// --- NETFLIX-STYLE WATCH PAGE ROUTING & PLAYER ---
document.addEventListener("DOMContentLoaded", function() {
    // Part A: Watch Page Handler (Runs only when inside watch.html)
    const playerPlaceholder = document.getElementById('playerPlaceholder');
    if (playerPlaceholder) {
        // Retrieve the single movie data passed through browser memory
        const currentWatchMovie = JSON.parse(localStorage.getItem('currentWatchMovie'));
        if (currentWatchMovie) {
            // Update page titles and categories dynamically
            document.getElementById('watchTitle').textContent = currentWatchMovie.title;
            document.getElementById('watchCategory').textContent = currentWatchMovie.category;
            // Inject the responsive iframe video player directly into the wrapper
            playerPlaceholder.outerHTML = `
                <iframe 
                    src="${currentWatchMovie.video}" 
                    allowfullscreen 
                    allow="autoplay; encrypted-media">
                </iframe>
            `;
        } else {
            // Error handling if someone navigates directly to watch.html without choosing a title
            document.querySelector('.player-container').innerHTML = `
                <p style="padding: 40px; text-align: center; color: #aaa;">
                    No movie selected. Please return to the homepage.
                </p>
            `;
        }
    }
    // Part B: Home Page Click Capturer (Monitors dynamically uploaded cards)
    // Whenever a link wrapping a dynamic card is clicked, we save its context
    document.body.addEventListener('click', function(event) {
        const targetLink = event.target.closest('.movie-card a');
        // If it's an uploaded custom movie card, block standard routing and process it custom
        if (targetLink && targetLink.getAttribute('href') !== 'lastkingdom.html' && !targetLink.getAttribute('href').startsWith('#')) {
            event.preventDefault();
            // Gather the text content and properties from the card element architecture
            const card = targetLink.closest('.movie-card');
            const title = card.querySelector('h3').textContent;
            const categorySpan = card.parentElement.previousElementSibling; // grabs the closest <h2> row title
            const categoryName = categorySpan ? categorySpan.textContent : "Dynamic Stream";
            const videoUrl = targetLink.getAttribute('href');
            // Save this specific structural context into temporary memory
            const movieToWatch = {
                title: title,
                category: categoryName,
                video: videoUrl
            };
            localStorage.setItem('currentWatchMovie', JSON.stringify(movieToWatch));
            // Redirect the user smoothly onto your Netflix-style player room
            window.location.href = 'watch.html';
        }
    });
});
// --- BROWSE CATEGORIES CLICK NAVIGATION ---
document.addEventListener("DOMContentLoaded", function() {
    const categoryDivs = document.querySelectorAll('.category');
    categoryDivs.forEach(div => {
        div.style.cursor = "pointer"; // Makes it look clickable like a button!
        div.addEventListener('click', function() {
            const selectedCategory = this.getAttribute('data-category');
            if (selectedCategory === "anime") {
                // Target the exact container from line 75 of your HTML
                const animeSection = document.querySelector('.movie-row.anime-row');
                if (animeSection) {
                    animeSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            } else if (selectedCategory === "top-rated") {
                // Smoothly scroll straight back to the top of the homepage
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            } else if (selectedCategory === "movies") {
                window.location.href = 'movies.html';
            } else if (selectedCategory === "series") {
                window.location.href = 'series.html';
            } else if (selectedCategory === "trending") {
                window.location.href = 'trending.html';
            }
        });
    });
});
// --- SIDEBAR DRAWER CONTROLLER ---
document.addEventListener("DOMContentLoaded", function() {
    const menuToggleBtn = document.getElementById('menuToggleBtn');
    const closeDrawerBtn = document.getElementById('closeDrawerBtn');
    const sidebarDrawer = document.getElementById('sidebarDrawer');
    const drawerOverlay = document.getElementById('drawerOverlay');
    if (menuToggleBtn) {
        menuToggleBtn.addEventListener('click', function() {
            sidebarDrawer.classList.add('open');
            drawerOverlay.classList.add('open');
        });
    }
    function closeDrawer() {
        sidebarDrawer.classList.remove('open');
        drawerOverlay.classList.remove('open');
    }
    if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeDrawer);
    if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);
});
function toggleMenu() {
    let menu = document.getElementById("sideMenu");
    if (menu.style.width === "250px") {
        menu.style.width = "0"; // Close it
    } else {
        menu.style.width = "250px"; // Open it
    }
}