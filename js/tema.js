/* Tema claro u oscuro de Laboratory: sigue el del dispositivo hasta que se elige uno, que se guarda solo en este navegador. */
(function(){
  var d = document.documentElement, m = matchMedia('(prefers-color-scheme: dark)'), K = 'laboratory-tema';
  function elegido(){ try { return localStorage.getItem(K); } catch (e) { return null; } }
  function pintar(){
    var o = (elegido() || (m.matches ? 'dark' : 'light')) === 'dark';
    d.dataset.theme = o ? 'dark' : 'light';
    [].forEach.call(document.querySelectorAll('.tema'), function(b){
      var t = o ? 'Modo claro' : 'Modo oscuro', s = b.querySelector('span');
      b.title = t; b.setAttribute('aria-label', t); if (s) s.textContent = t;
    });
    [].forEach.call(document.querySelectorAll('img[src*="/marca/"]'), function(i){
      var a = i.getAttribute('src'), n = o ? a.replace(/\/iconos\/(?!oscuro\/)/, '/iconos/oscuro/').replace('letra-negra.svg', 'letra-blanca.svg') : a.replace('/iconos/oscuro/', '/iconos/').replace('letra-blanca.svg', 'letra-negra.svg');
      if (n !== a) i.setAttribute('src', n);
    });
  }
  pintar();
  window.pintarTema = pintar;
  document.addEventListener('DOMContentLoaded', pintar);
  m.addEventListener('change', pintar);
  addEventListener('storage', function(e){ if (e.key === K) pintar(); });
  document.addEventListener('click', function(e){
    if (!e.target.closest('.tema')) return;
    try { localStorage.setItem(K, d.dataset.theme === 'dark' ? 'light' : 'dark'); } catch (x) {}
    pintar();
  });
})();
