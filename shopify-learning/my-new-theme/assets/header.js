document.addEventListener('DOMContentLoaded', () => {

  const button =
    document.querySelector('.mobile-menu-toggle');

  const menu =
    document.querySelector('.mobile-menu');

  button?.addEventListener('click', () => {

    menu.classList.toggle('active');

  });

});