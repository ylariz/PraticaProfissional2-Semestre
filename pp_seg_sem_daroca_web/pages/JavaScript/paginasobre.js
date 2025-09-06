const navBar = document.querySelector(".nav-bar");

    fetch("./components/nav-bar.html")
        .then(resp => {
            return resp.text();
        })
        .then(arq => {
            navBar.innerHTML = arq;

        })