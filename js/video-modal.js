/**
 * Video Modal System - Video-Agnostic
 * Supports both Vimeo embeds and local MP4 files
 * Switch between implementations by commenting/uncommenting HTML sections
 */

document.addEventListener('DOMContentLoaded', function() {
    const openButton = document.querySelector('.who-play-button');
    const modalOverlay = document.getElementById('videoModalOverlay');
    const closeButton = document.getElementById('videoModalClose');

    // Get video elements (only one will be active at a time)
    const vimeoIframe = document.getElementById('vimeoPlayer');
    const localVideo = document.getElementById('localVideo');

    // Initialize Vimeo Player if iframe exists
    let vimeoPlayer = null;
    if (vimeoIframe && typeof Vimeo !== 'undefined') {
        vimeoPlayer = new Vimeo.Player(vimeoIframe);
    }

    // CRITICAL: Ensure modal is closed and video is stopped on page load
    // This prevents the bug where video plays in background after navigation
    if (modalOverlay) {
        modalOverlay.classList.remove('active');
    }
    document.body.style.overflow = '';

    // Stop any videos that might be playing
    if (vimeoPlayer) {
        vimeoPlayer.pause().catch(() => {}); // Catch errors if video isn't loaded yet
        vimeoPlayer.setCurrentTime(0).catch(() => {});
    }
    if (localVideo) {
        localVideo.pause();
        localVideo.currentTime = 0;
        localVideo.muted = true; // Ensure it's muted on load
    }

    /**
     * Open Modal
     */
    function openModal(e) {
        e.preventDefault();
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scroll

        // Autoplay video based on which type is active
        if (vimeoPlayer) {
            // Vimeo: Unmute and play with sound
            vimeoPlayer.setMuted(false).then(function() {
                vimeoPlayer.play();
            });
        } else if (localVideo) {
            // Local Video: Unmute and play with sound
            localVideo.muted = false;
            localVideo.play();
        }
    }

    /**
     * Close Modal
     */
    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = ''; // Restore scroll

        // Stop and reset video based on which type is active
        if (vimeoPlayer) {
            // Vimeo: Pause and reset to start
            vimeoPlayer.pause();
            vimeoPlayer.setCurrentTime(0);
        } else if (localVideo) {
            // Local Video: Pause and reset to start
            localVideo.pause();
            localVideo.currentTime = 0;
        }
    }

    /**
     * Event Listeners
     */

    // Open modal when "Watch Story" button is clicked
    if (openButton) {
        openButton.addEventListener('click', openModal);
    }

    // Close modal when close button is clicked
    if (closeButton) {
        closeButton.addEventListener('click', closeModal);
    }

    // Close modal when clicking outside the video container
    if (modalOverlay) {
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });
});
