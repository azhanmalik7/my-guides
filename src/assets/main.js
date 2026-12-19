// Copy buttons on code blocks
document.querySelectorAll('.prose pre').forEach(function (pre) {
  var b = document.createElement('button');
  b.type = 'button';
  b.textContent = 'Copy';
  b.addEventListener('click', function () {
    var text = pre.querySelector('code') ? pre.querySelector('code').innerText : pre.innerText;
    var done = function (t) { b.textContent = t; setTimeout(function () { b.textContent = 'Copy'; }, 1500); };
    try { navigator.clipboard.writeText(text).then(function () { done('Copied'); }, function () { done('Select text'); }); }
    catch (e) { done('Select text'); }
  });
  pre.appendChild(b);
});

// Forms with no action set show a setup note instead of failing silently
document.querySelectorAll('form[data-signup], form[data-hire]').forEach(function (f) {
  if (f.getAttribute('action')) return;
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = f.querySelector('[data-ok]') || f.nextElementSibling;
    if (ok) ok.hidden = false;
  });
});
