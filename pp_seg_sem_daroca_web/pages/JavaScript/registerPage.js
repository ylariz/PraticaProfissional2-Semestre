const backbtn = document.getElementById('backbtn');

fetch('./components/backbtn.html')
  .then(response => response.text())
  .then(html => {
    document.body.insertAdjacentHTML('beforeend', html);
  });