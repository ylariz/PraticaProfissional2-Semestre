const backbtn = document.getElementById('backbtn');

fetch ('./components/backbtn.html')
    .then(resp => resp.text())
    .then(html => {
        document.body.insertAdjacentHTML('beforeend', html);
});


const footer = document.getElementById("footer");
fetch('./components/footer.html')
  .then(response => response.text())
  .then(html => {
    document.body.insertAdjacentHTML('beforeend', html);
});




