document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('nav a');
    const gameContainer = document.getElementById('game-container');

    const games = {
        game1: { title: 'Frozen Bubbles', url: 'https://cdn.htmlgames.com/FrozenBubbles/index.html' },
        game2: { title: 'Travel Mahjong', url: 'https://cdn.htmlgames.com/TravelMahjong/index.html' },
        game3: { title: 'Xmas Card Connect', url: 'https://cdn.htmlgames.com/XmasCardConnect/index.html' },
        game4: { title: '2048 Christmas', url: 'https://cdn.htmlgames.com/2048Christmas/index.html' },
        game5: { title: 'Unlock The King', url: 'https://cdn.htmlgames.com/UnlockTheKing/index.html' }
    };

    navLinks.forEach(link => {
        const gameId = link.dataset.game;
        const game = games[gameId];
        if (game) {
            link.textContent = game.title;
        }

        link.addEventListener('click', (event) => {
            event.preventDefault();
            const gameUrl = game.url;

            if (gameUrl) {
                gameContainer.innerHTML = `<iframe src="${gameUrl}" width="100%" height="100%" frameborder="0"></iframe>`;
            } else {
                gameContainer.innerHTML = '<p>Game not found!</p>';
            }
        });
    });
});
