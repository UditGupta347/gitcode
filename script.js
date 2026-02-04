
const BASE_DOWNLOADS = 0;
function updateDownloadCount() {
    let localClicks = parseInt(localStorage.getItem('leetcode_extension_downloads') || '0');
    const totalDownloads = BASE_DOWNLOADS + localClicks;
    const counterElement = document.getElementById('download-count-number');
    if (counterElement) {

        counterElement.textContent = totalDownloads.toLocaleString();
    }
}
function handleDownload() {
    let localClicks = parseInt(localStorage.getItem('leetcode_extension_downloads') || '0');
    localClicks++;
    localStorage.setItem('leetcode_extension_downloads', localClicks);

    updateDownloadCount();
}

document.addEventListener('DOMContentLoaded', () => {
    updateDownloadCount();

    const downloadBtn = document.getElementById('btn-download');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', handleDownload);
    }

    const images = document.querySelectorAll('.step-image');
    images.forEach(img => {
        img.addEventListener('click', () => {
            const overlay = document.createElement('div');
            overlay.className = 'lightbox-overlay';

            const largeImg = document.createElement('img');
            largeImg.src = img.src;
            largeImg.className = 'lightbox-image';

            overlay.appendChild(largeImg);
            document.body.appendChild(overlay);

            // Close on click
            overlay.addEventListener('click', () => {
                overlay.remove();
            });
        });
    });
});
