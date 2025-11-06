const navBar = document.getElementById("fetchNavBar");

fetch("./components/nav-bar.html")
    .then(resp => {
        return resp.text();
    })
    .then(arq => {
        navBar.innerHTML = arq;

    })

navBar.style.position = "sticky";
navBar.style.top = "0";
navBar.style.zIndex = "1000";

const footer = document.getElementById("footer");
fetch("./components/footer.html")
    .then(resp => {
        return resp.text();
    })
    .then(arq => {
        footer.innerHTML = arq;
    });



// Função para verificar autenticação

function verificaAuth() {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = '/pp_seg_sem_daroca_web/pages/loginPage.html';
    }
}

// verificaAuth();
