const avalie = document.querySelector('.avalie');
const missao = document.querySelector('.missaoCards');
const valor = document.querySelector('.valores');



const icons = `
    <div class='cardAvalie'>
      <span class="material-symbols-outlined">
        group
      </span>
      <p id='verde'>15k+</p>
      <p>Cliente Satisfeitos</p>
    </div>

    <div class='cardAvalie'>
      <span class="material-symbols-outlined">
        nest_eco_leaf
      </span>
      <p id='verde'>500+</p>
      <p>Produtos Frescos</p>
    </div>

    <div class='cardAvalie'>
      <span class="material-symbols-outlined">
        editor_choice
      </span>
      <p id='verde'>98%</p>
      <p>Qualidade Garantida</p>
    </div>

    <div class='cardAvalie'>
      <span class="material-symbols-outlined">
        local_shipping
      </span>
      <p id='verde'>24h</p>
      <p>Entrega Rápida</p>
    </div>
    `;


const missaoCard = ` 
          <div class="cardMissao">

                <div id="card1">
                  <span class="material-symbols-outlined"> nest_eco_leaf </span>
                </div>

                <div id="card2">
                    <span class="material-symbols-outlined">favorite</span>
                </div>

                <div id="card3">
                  <span class="material-symbols-outlined">psychiatry</span>
                </div>

                <div id="card4">
                    <span class="material-symbols-outlined">editor_choice</span>
                </div>

            </div>`

const valores = `
 <div class="valor">

                        <div class="iconeValor">
                           <span class="material-symbols-outlined"> nest_eco_leaf </span>
                        </div>

                        <h2 class="titulovalor">
                            Sustentabilidade
                        </h2>

                        <p class="paraValor">Comprometidos com práticas sustentáveis e<br> responsabilidade ambiental em
                            toda
                            nossa<br> cadeia
                            produtiva.</p>
                    </div>
                    <div class="valor">
                        <div class="iconeValor">
                            <span class="material-symbols-outlined">favorite</span>
                        </div>

                        <h2 class="titulovalor">
                            Qualidade Premium
                        </h2>

                        <p class="paraValor">
                            Selecionamos cuidadosamente cada produto<br> para garantir frescor e qualidade superior em<br> sua
                            mesa.
                        </p>
                    </div>
                    <div class="valor">
                        <div class="iconeValor">
                             <span class="material-symbols-outlined">psychiatry</span>
                        </div>

                        <h2 class="titulovalor">
                            Origem confiavel
                        </h2>

                        <p class="paraValor">
                            Trabalhamos diretamente com produtores<br> locais, garantindo procedência e apoiando a<br>
                            agricultura
                            familiar.
                        </p>
                    </div>`


valor.innerHTML = valores;
missao.innerHTML = missaoCard;
avalie.innerHTML = icons;