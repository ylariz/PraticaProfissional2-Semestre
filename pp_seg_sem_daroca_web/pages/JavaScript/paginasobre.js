const container = document.querySelector('.avalie');



const iconsHTML = `
<div class='cardAvalie'>
  <span class="material-symbols-outlined">
    group
  </span>
  <p>15k+</p>
  <p>Cliente Satisfeitos</p>
</div>

<div class='cardAvalie'>
  <span class="material-symbols-outlined">
    nest_eco_leaf
  </span>
  <p>500+</p>
  <p>Produtos Frescos</p>
</div>

<div class='cardAvalie'>
  <span class="material-symbols-outlined">
    editor_choice
  </span>
  <p>98%</p>
  <p>Qualidade Garantida</p>
</div>

<div class='cardAvalie'>
  <span class="material-symbols-outlined">
    local_shipping
  </span>
  <p>24h</p>
  <p>Entrega Rápida</p>
</div>
`;

container.innerHTML = iconsHTML;