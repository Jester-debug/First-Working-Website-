// Get the song form and song list
const songForm = document.getElementById("songForm");
const songList = document.getElementById("songList");

// Load saved songs from local storage
let songs = JSON.parse(localStorage.getItem("songs")) || [];

// Display saved songs
function displaySongs() {

    songList.innerHTML = "";

    songs.forEach(function(song, index) {

        const songCard = document.createElement("div");
        songCard.className = "song-card";

        const title = document.createElement("h3");
        title.textContent = song.title;

        const artist = document.createElement("p");
        artist.textContent = "Artist: " + song.artist;

        const genre = document.createElement("p");
        genre.textContent = "Genre: " + song.genre;

        const description = document.createElement("p");
        description.textContent = song.description;

        const link = document.createElement("a");
        link.href = song.link;
        link.textContent = "Listen to Song";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        // Create a remove button
        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove Song";

        removeButton.addEventListener("click", function() {

            // Remove the selected song
            songs.splice(index, 1);

            // Update local storage
            localStorage.setItem("songs", JSON.stringify(songs));

            // Refresh the song list
            displaySongs();

        });

        songCard.appendChild(title);
        songCard.appendChild(artist);
        songCard.appendChild(genre);
        songCard.appendChild(description);
        songCard.appendChild(link);
        songCard.appendChild(removeButton);

        songList.appendChild(songCard);

    });

}

// Submit a new song
songForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get information from the form
    const songTitle = document.getElementById("songTitle").value;
    const artistName = document.getElementById("artistName").value;
    const songGenre = document.getElementById("songGenre").value;
    const songLink = document.getElementById("songLink").value;
    const songDescription = document.getElementById("songDescription").value;

    // Create a new song
    const newSong = {
        title: songTitle,
        artist: artistName,
        genre: songGenre,
        link: songLink,
        description: songDescription
    };

    // Add the song to the list
    songs.push(newSong);

    // Save songs in local storage
    localStorage.setItem("songs", JSON.stringify(songs));

    // Display updated songs
    displaySongs();

    // Clear the form
    songForm.reset();

    alert("Your song recommendation has been submitted!");

});

// Display songs when the website opens
displaySongs();