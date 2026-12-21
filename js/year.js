document.addEventListener('DOMContentLoaded', function () {
    const yearElement = document.querySelector('.copyright-year');

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});
