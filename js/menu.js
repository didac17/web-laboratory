/* Menú de la cabecera: se cierra con Escape, al pulsar fuera o al elegir una opción. */
(function(){
  var m = document.querySelector('.menu');
  if (!m) return;
  document.addEventListener('click', function(e){ if (m.open && (!m.contains(e.target) || e.target.closest('a'))) m.open = false; });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && m.open){ m.open = false; m.querySelector('summary').focus(); } });
})();
