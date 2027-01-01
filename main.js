// Toggle the menu display on click
function toggleMenu() {
  var menu = document.querySelector('.yl-nav-menu');
  var button = document.querySelector('.hamburger');
  var isOpen = menu.classList.toggle('yl-nav-active');
  button.setAttribute('aria-expanded', String(isOpen));
}