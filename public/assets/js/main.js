document.addEventListener('DOMContentLoaded', function() {
    // Inicializar dropdowns do Bootstrap
    document.querySelectorAll('.dropdown-toggle').forEach(function(drop) {
      new bootstrap.Dropdown(drop);
    });

    // Evitar fechar o menu ao clicar em submenus
    document.querySelectorAll('.dropdown-submenu > .has-arrow').forEach(function(element) {
      element.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        const nextMenu = this.nextElementSibling;
        if (nextMenu) {
          nextMenu.classList.toggle('show');
        }
      });
    });
  });