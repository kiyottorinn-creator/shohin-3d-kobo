document.querySelectorAll('.item').forEach(function (item) {
  var big = item.querySelector('.big');
  item.querySelectorAll('.t').forEach(function (btn) {
    btn.addEventListener('click', function () {
      item.querySelectorAll('.t').forEach(function (b) { b.classList.remove('on'); });
      btn.classList.add('on');
      if (btn.dataset.movie) {
        big.innerHTML = '<video src="' + btn.dataset.movie + '" autoplay loop muted playsinline></video>';
      } else {
        big.innerHTML = '<img src="' + btn.dataset.src + '" alt="">';
      }
    });
  });
});