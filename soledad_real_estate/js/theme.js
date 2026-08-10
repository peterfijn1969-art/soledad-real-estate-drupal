(function (Drupal, once) {
  Drupal.behaviors.soledadRealEstate = {
    attach: function (context) {
      once('soledad-menu', '.menu-toggle', context).forEach(function (button) {
        var nav = document.getElementById(
          button.getAttribute('aria-controls')
        );

        var open = button.getAttribute('aria-expanded') === 'true';

        button.setAttribute('aria-expanded', String(!open));
        nav.classList.toggle('is-open', !open);
      });
    }
  };
})(Drupal, once);
