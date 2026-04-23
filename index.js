function show(id, el) {
  document.querySelectorAll('.page').forEach(function(p){ p.classList.remove('visible'); });
  document.querySelectorAll('.tab').forEach(function(t){ t.classList.remove('active'); });
  document.getElementById('page-'+id).classList.add('visible');
  el.classList.add('active');
}