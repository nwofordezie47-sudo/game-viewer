const API_URL = 'https://www.freetogame.com/api/games';

const PROXY_URL = 'https://corsproxy.io/?';

const gameGrid = document.getElementById('game-grid');

async function fetchGames() {
    try {
            // Using allorigins proxy to bypass CORS
        const response = await fetch(`${PROXY_URL}${API_URL}`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const games = await response.json();
        displayGames(games);
    } catch (error) {
        console.error('Error fetching games:', error);
        gameGrid.innerHTML = `
            <div class="error-message">
                <h2>Oops! Something went wrong.</h2>
                <p>Failed to load games. Please try again later.</p>
                <p class="small">Error: ${error.message}</p>
            </div>
        `;
    }
}

function displayGames(games) {
    gameGrid.innerHTML = ''; // Clear loading state

    // Limit to first 50 games for performance/demo
    const displayList = games.slice(0, 50);

    displayList.forEach(game => {
        const card = document.createElement('div');
        card.className = 'game-card';
        
        card.innerHTML = `
            <img src="${game.thumbnail}" alt="${game.title}" class="game-thumbnail" loading="lazy">
            <div class="game-content">
                <h2 class="game-title">${game.title}</h2>
                <p class="game-description">${game.short_description}</p>
                <div class="game-meta">
                    <span class="badge">${game.genre}</span>
                    <span class="platform-icon">${getPlatformIcon(game.platform)}</span>
                </div>
            </div>
            <a href="${game.game_url}" target="_blank" style="text-decoration:none; position:absolute; top:0; left:0; width:100%; height:100%;"></a>
        `;
        
        // Make the whole card clickable via the anchor tag overlay
        card.style.position = 'relative';
        
        gameGrid.appendChild(card);
    });
}

function getPlatformIcon(platform) {
    if (platform.includes('Windows')) return '🖥️';
    if (platform.includes('Browser')) return '🌐';
    return '🎮';
}

// Initialize
document.addEventListener('DOMContentLoaded', fetchGames);

const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
