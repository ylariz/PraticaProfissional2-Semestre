const container = document.querySelector('.avalie');



const iconsHTML = `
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

container.innerHTML = iconsHTML;