document.addEventListener('DOMContentLoaded', function () {
  const copyrightElement = document.querySelector('.copyright p');

  if (copyrightElement) {
    copyrightElement.textContent =
      copyrightElement.textContent.replace(
        '{year}',
        String(new Date().getFullYear())
      );
  }
});
