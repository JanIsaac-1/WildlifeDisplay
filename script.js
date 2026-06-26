document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('wildlifeVideo');
    const videoWrapper = document.getElementById('videoWrapper');
    const actionBtn = document.getElementById('videoActionBtn');

    actionBtn.addEventListener('click', () => {
        
        if (!videoWrapper.classList.contains('hidden')) {
            video.pause();
            videoWrapper.classList.add('hidden');
            actionBtn.textContent = 'Play Video';
        } else {
            videoWrapper.classList.remove('hidden');
            video.play();
            actionBtn.textContent = 'Hide Video';
        }
        
    });
});