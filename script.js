// Music data with sample MP3 URLs
const musicLibrary = {
    'raanjhana': {
        title: 'Raanjhana',
        artist: 'Arijit Singh',
        cover: 'https://source.unsplash.com/random/300x300/?bollywood',
        file: 'raanjhana.mp3', // Replace with actual MP3 URL
        duration: '4:34' // Adjust duration to match the actual song length
    },
    'bardali': {
        title: 'Bardail',
        artist: 'Folk Artist',
        cover: 'https://source.unsplash.com/random/300x300/?folk',
        file: 'bardali.mp3', // Replace with actual MP3 URL
        duration: '4:20'
    },
    'sanam_teri_kasam': {
        title: 'Sanam Teri Kasam',
        artist: 'Various Artists',
        cover: 'https://source.unsplash.com/random/300x300/?romantic',
        file: 'sanam_teri_kasam.mp3', // Replace with actual MP3 URL
        duration: '5:10'
    },
    'rock': {
        title: 'O SAJNI RE ',
        artist: 'Rock Band',
        cover: 'https://source.unsplash.com/random/300x300/?rock',
        file: 'o_sajni_re.mp3', // Replace with actual MP3 URL
        duration: '3:15'
    },
    'chill': {
        title: 'O MAAHI',
        artist: 'Chill Artist',
        cover: 'https://source.unsplash.com/random/300x300/?chill',
        file: 'o_mahi.mp3', // Replace with actual MP3 URL
        duration: '4:05'
    },
    'latin': {
        title: 'PAON KI JUTTI',
        artist: 'Latin Artist',
        cover: 'https://source.unsplash.com/random/300x300/?latin',
        file: 'pau__ki_jutti.mp3', // Replace with actual MP3 URL
        duration: '3:30'
    },
    'discover': {
        title: 'Discover Weekly',
        artist: 'Various Artists',
        cover: 'https://source.unsplash.com/random/300x300/?discover',
        file: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
        duration: '3:50'
    },
    'radar': {
        title: 'Release Radar',
        artist: 'Various Artists',
        cover: 'https://source.unsplash.com/random/300x300/?radar',
        file: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
        duration: '4:15'
    },
    'mix1': {
        title: 'Daily Mix 1',
        artist: 'Various Artists',
        cover: 'https://source.unsplash.com/random/300x300/?mix',
        file: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
        duration: '3:25'
    },
    'mix2': {
        title: 'Daily Mix 2',
        artist: 'Various Artists',
        cover: 'https://source.unsplash.com/random/300x300/?daily',
        file: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
        duration: '4:40'
    },
    'workout': {
        title: 'Workout Mix',
        artist: 'Energy Artist',
        cover: 'https://source.unsplash.com/random/300x300/?workout',
        file: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
        duration: '3:55'
    },
    'roadtrip': {
        title: 'Road Trip',
        artist: 'Travel Artist',
        cover: 'https://source.unsplash.com/random/300x300/?roadtrip',
        file: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
        duration: '4:10'
    },
    'party': {
        title: 'Party Time',
        artist: 'Party Artist',
        cover: 'https://source.unsplash.com/random/300x300/?party',
        file: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3',
        duration: '3:20'
    },
    'blinding_lights': {
        title: 'Blinding Lights',
        artist: 'The Weeknd',
        cover: 'https://source.unsplash.com/random/300x300/?weeknd',
        file: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3',
        duration: '3:22'
    },
    'save_your_tears': {
        title: 'Save Your Tears',
        artist: 'The Weeknd',
        cover: 'https://source.unsplash.com/random/300x300/?weeknd',
        file: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3',
        duration: '3:35'
    },
    'levitating': {
        title: 'Levitating',
        artist: 'Dua Lipa',
        cover: 'https://source.unsplash.com/random/300x300/?dualipa',
        file: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3',
        duration: '3:23'
    },
    'stay': {
        title: 'Stay',
        artist: 'The Kid LAROI, Justin Bieber',
        cover: 'https://source.unsplash.com/random/300x300/?justinbieber',
        file: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-17.mp3',
        duration: '2:21'
    }
}; // Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-links li[data-page]');
    const pageContents = document.querySelectorAll('.page-content');
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const sidebar = document.querySelector('.sidebar');

    // Audio player elements
    const audioPlayer = document.getElementById('audio-player');
    const playPauseBtn = document.getElementById('play-pause');
    const prevBtn = document.getElementById('prev-song');
    const nextBtn = document.getElementById('next-song');
    const progressBar = document.getElementById('progress-bar');
    const progress = document.getElementById('progress');
    const currentTimeEl = document.getElementById('current-time');
    const durationEl = document.getElementById('duration');
    const volumeLevel = document.getElementById('volume-level');

    let currentSongId = null;
    let isPlaying = false;
    let currentPlaylist = [];
    let currentSongIndex = 0;

    // Function to show a specific page
    function showPage(pageId) {
        // Hide all pages
        pageContents.forEach(page => {
            page.classList.remove('active');
        });

        // Show the selected page
        document.getElementById(pageId).classList.add('active');

        // Update active navigation link
        navLinks.forEach(link => {
            if (link.getAttribute('data-page') === pageId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Update URL hash
        window.location.hash = pageId;

        // On mobile, close sidebar after selecting a page
        if (window.innerWidth <= 1024) {
            sidebar.classList.remove('active');
        }
    }

    // Add click event to navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const pageId = this.getAttribute('data-page');
            showPage(pageId);
        });
    });

    // Toggle mobile navigation
    mobileNavToggle.addEventListener('click', function() {
        sidebar.classList.toggle('active');
    });

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(event) {
        if (window.innerWidth <= 1024 &&
            sidebar.classList.contains('active') &&
            !sidebar.contains(event.target) &&
            !mobileNavToggle.contains(event.target)) {
            sidebar.classList.remove('active');
        }
    });

    // Check URL hash on page load
    if (window.location.hash) {
        const pageId = window.location.hash.substring(1);
        if (document.getElementById(pageId)) {
            showPage(pageId);
        }
    }

    // Play a song
    function playSong(songId) {
        if (!musicLibrary[songId]) return;

        const song = musicLibrary[songId];
        audioPlayer.src = song.file;
        audioPlayer.load();

        // Update UI
        document.querySelector('.now-playing img').src = song.cover;
        document.querySelector('.track-info h4').textContent = song.title;
        document.querySelector('.track-info p').textContent = song.artist;
        durationEl.textContent = song.duration;

        // Play the audio
        audioPlayer.play().then(() => {
            isPlaying = true;
            playPauseBtn.classList.remove('fa-play-circle');
            playPauseBtn.classList.add('fa-pause-circle');
            currentSongId = songId;

            // Highlight the playing song in lists
            document.querySelectorAll('.song-list tr.playing').forEach(el => {
                el.classList.remove('playing');
            });

            document.querySelectorAll(`[data-song="${songId}"]`).forEach(el => {
                el.classList.add('playing');
            });
        }).catch(error => {
            console.error('Playback failed:', error);
        });
    }

    // Toggle play/pause
    function togglePlayPause() {
        if (audioPlayer.src) {
            if (isPlaying) {
                audioPlayer.pause();
                playPauseBtn.classList.remove('fa-pause-circle');
                playPauseBtn.classList.add('fa-play-circle');
            } else {
                audioPlayer.play();
                playPauseBtn.classList.remove('fa-play-circle');
                playPauseBtn.classList.add('fa-pause-circle');
            }
            isPlaying = !isPlaying;
        } else if (currentSongId) {
            // If we have a current song but no source, play it
            playSong(currentSongId);
        }
    }

    // Update progress bar
    function updateProgress() {
        const {
            currentTime,
            duration
        } = audioPlayer;
        if (duration) {
            const progressPercent = (currentTime / duration) * 100;
            progress.style.width = `${progressPercent}%`;

            // Format time for display
            currentTimeEl.textContent = formatTime(currentTime);
        }
    }

    // Set progress bar on click
    progressBar.addEventListener('click', function(e) {
        if (audioPlayer.duration) {
            const width = this.clientWidth;
            const clickX = e.offsetX;
            const duration = audioPlayer.duration;
            audioPlayer.currentTime = (clickX / width) * duration;
        }
    });

    // Format time in minutes:seconds
    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }

    // Event listeners for audio player
    audioPlayer.addEventListener('timeupdate', updateProgress);
    audioPlayer.addEventListener('ended', playNextSong);
    playPauseBtn.addEventListener('click', togglePlayPause);

    // Play next song
    function playNextSong() {
        if (currentPlaylist.length > 0) {
            currentSongIndex = (currentSongIndex + 1) % currentPlaylist.length;
            playSong(currentPlaylist[currentSongIndex]);
        }
    }

    // Play previous song
    function playPrevSong() {
        if (currentPlaylist.length > 0) {
            currentSongIndex = (currentSongIndex - 1 + currentPlaylist.length) % currentPlaylist.length;
            playSong(currentPlaylist[currentSongIndex]);
        }
    }

    prevBtn.addEventListener('click', playPrevSong);
    nextBtn.addEventListener('click', playNextSong);

    // Set up click events for song cards and list items
    document.querySelectorAll('.playlist-card, .song-list tr').forEach(item => {
        item.addEventListener('click', function(e) {
            // Don't trigger if clicking on a button or link
            if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A' ||
                e.target.closest('button') || e.target.closest('a')) {
                return;
            }

            const songId = this.getAttribute('data-song');
            if (songId && musicLibrary[songId]) {
                // Create a playlist from the current context
                if (this.closest('.playlist-grid')) {
                    // For grid items, create playlist from all items in the same grid
                    const grid = this.closest('.playlist-grid');
                    currentPlaylist = Array.from(grid.querySelectorAll('.playlist-card'))
                        .map(card => card.getAttribute('data-song'))
                        .filter(id => id && musicLibrary[id]);

                    currentSongIndex = currentPlaylist.indexOf(songId);
                } else if (this.closest('.song-list')) {
                    // For list items, create playlist from all items in the same list
                    const list = this.closest('tbody');
                    currentPlaylist = Array.from(list.querySelectorAll('tr'))
                        .map(row => row.getAttribute('data-song'))
                        .filter(id => id && musicLibrary[id]);

                    currentSongIndex = currentPlaylist.indexOf(songId);
                }

                playSong(songId);
            }
        });
    });

    // Set up play button events
    document.querySelectorAll('.play-button').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const card = this.closest('.playlist-card');
            const songId = card.getAttribute('data-song');

            if (songId && musicLibrary[songId]) {
                // Create a playlist from the current grid
                const grid = card.closest('.playlist-grid');
                currentPlaylist = Array.from(grid.querySelectorAll('.playlist-card'))
                    .map(card => card.getAttribute('data-song'))
                    .filter(id => id && musicLibrary[id]);

                currentSongIndex = currentPlaylist.indexOf(songId);
                playSong(songId);
            }
        });
    });

    // Volume control
    const volumeBar = document.querySelector('.volume-bar');
    volumeBar.addEventListener('click', function(e) {
        const width = this.clientWidth;
        const clickX = e.offsetX;
        const volumeLevel = clickX / width;

        audioPlayer.volume = volumeLevel;
        document.getElementById('volume-level').style.width = `${volumeLevel * 100}%`;
    });

    // Set initial volume
    audioPlayer.volume = 0.7;
    document.getElementById('volume-level').style.width = '70%';

    // Simulate album hover effects for play buttons
    const albumCards = document.querySelectorAll('.playlist-card');

    albumCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.querySelector('.play-button').style.opacity = '1';
            this.querySelector('.play-button').style.transform = 'translateY(0)';
        });

        card.addEventListener('mouseleave', function() {
            this.querySelector('.play-button').style.opacity = '0';
            this.querySelector('.play-button').style.transform = 'translateY(10px)';
        });
    });

    // Create floating emojis
    const emojiContainer = document.getElementById('emoji-container');
    const musicEmojis = ['🎵', '🎶', '🎧', '🎤', '🎷', '🎸', '🎹', '🥁', '📻', '🎼'];

    function createEmoji() {
        const emoji = document.createElement('div');
        emoji.classList.add('floating-emoji');
        emoji.textContent = musicEmojis[Math.floor(Math.random() * musicEmojis.length)];

        // Random position
        const startPosition = Math.random() * 100;
        emoji.style.left = `${startPosition}vw`;

        // Random size
        const size = Math.random() * 20 + 15;
        emoji.style.fontSize = `${size}px`;

        // Random animation duration
        const duration = Math.random() * 20 + 10;
        emoji.style.animationDuration = `${duration}s`;

        emojiContainer.appendChild(emoji);

        // Remove emoji after animation completes
        setTimeout(() => {
            emoji.remove();
        }, duration * 1000);
    }

    // Create emojis at regular intervals
    setInterval(createEmoji, 1000);

    // Create initial emojis
    for (let i = 0; i < 10; i++) {
        setTimeout(createEmoji, i * 200);
    }

    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 1024) {
            sidebar.classList.remove('active');
        }
    });
    audioPlayer.addEventListener('loadedmetadata', function() {
        durationEl.textContent = formatTime(audioPlayer.duration);
    });
});