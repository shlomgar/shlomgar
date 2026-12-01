
// Get the game ID from the URL

const params = new URLSearchParams(window.location.search);
const gameID = params.get("game");

// Game database

const games = {
    "gambling-core-simulator-ii": {
        title: "Gambling Core Simulator II",
        file: "Games/gambling-core-simulator-ii.html"
    },

    "monday": {
        title: "Monday",
        file: "Games/monday.html"
    }
};

// Find the selected game

const game = games[gameID];

if (game) {

    document.getElementById("game-title").textContent = game.title;

    const iframe = document.createElement("iframe");

    iframe.src = game.file;
    iframe.width = "800";
    iframe.height = "600";
    iframe.allowFullscreen = true;

    document.getElementById("game-container").appendChild(iframe);

} else {

    document.getElementById("game-title").textContent = "Game not found!";

}
