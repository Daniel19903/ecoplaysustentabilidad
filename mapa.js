// ===== Menu hamburguer =====
function toggleMenu() {
  const menu = document.getElementById('mainMenu');
  const icon = document.querySelector('.hamburger-menu');
  menu.classList.toggle('active');
  icon.classList.toggle('active');
}

// ===== Navegação com animação =====
function navigateTo(page) {
  document.body.classList.add('page-flip');
  setTimeout(() => {
    window.location.href = page;
  }, 1000);
}

// ===== Inicialização do mapa =====
const map = L.map('map').setView([-23.5505, -46.6333], 13); // São Paulo

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

// ===== Ícone personalizado =====
const greenIcon = L.icon({
  iconUrl: 'https://maps.gstatic.com/mapfiles/ms2/micons/green-dot.png',
  iconSize: [32, 32],
});

// ===== Marcadores fixos de exemplo =====
const fixedMarkers = [
  {
    coords: [-23.5505, -46.6333],
    popup: "♻️ Ponto de Reciclagem - Rua XV de Novembro, Centro - São Paulo"
  }
];

fixedMarkers.forEach(loc => {
  L.marker(loc.coords, {icon: greenIcon}).addTo(map).bindPopup(loc.popup);
});

// ===== Adicionar novo ponto com formulário elegante =====
map.on('click', function(e) {
  const lat = e.latlng.lat.toFixed(4);
  const lng = e.latlng.lng.toFixed(4);

  const popupContent = `
    <div style="font-family: Montserrat; max-width:220px;">
      <h4 style="color:#32cd32;">Adicionar Local Sustentável</h4>
      <label>Título:</label><br>
      <input id="title-${lat}-${lng}" type="text" placeholder="Ex: Coleta de lixo" style="width: 95%;"><br><br>

      <label>Categoria:</label><br>
      <select id="cat-${lat}-${lng}" style="width: 95%;">
        <option value="Reciclagem">♻️ Reciclagem</option>
        <option value="Energia">⚡ Energia</option>
        <option value="Água">💧 Água</option>
        <option value="Verde">🌳 Área Verde</option>
      </select><br><br>

      <label>Descrição:</label><br>
      <textarea id="desc-${lat}-${lng}" placeholder="Explique o problema ou sugestão" style="width: 95%; height:60px;"></textarea><br><br>

      <button onclick="saveLocation('${lat}', '${lng}')" style="background:#32cd32; color:#fff; border:none; padding:6px 12px; border-radius:6px; cursor:pointer;">Salvar</button>
    </div>
  `;

  L.marker([lat, lng], {icon: greenIcon}).addTo(map)
    .bindPopup(popupContent)
    .openPopup();
});

// ===== Salvar local no localStorage =====
function saveLocation(lat, lng) {
  const title = document.getElementById(`title-${lat}-${lng}`).value.trim();
  const cat = document.getElementById(`cat-${lat}-${lng}`).value;
  const desc = document.getElementById(`desc-${lat}-${lng}`).value.trim();

  if (!title || !desc) {
    alert("⚠️ Por favor, preencha o título e a descrição.");
    return;
  }

  const newPoint = { lat: parseFloat(lat), lng: parseFloat(lng), title, cat, desc };
  const saved = JSON.parse(localStorage.getItem('ecoMap')) || [];
  saved.push(newPoint);
  localStorage.setItem('ecoMap', JSON.stringify(saved));

  alert("✅ Local salvo com sucesso!");
}

// ===== Carregar locais salvos ao iniciar =====
window.addEventListener('load', () => {
  const saved = JSON.parse(localStorage.getItem('ecoMap')) || [];
  saved.forEach(loc => {
    L.marker([loc.lat, loc.lng], {icon: greenIcon}).addTo(map)
      .bindPopup(`
        <b>${loc.title}</b><br>
        Categoria: ${loc.cat}<br>
        Coordenadas: ${loc.lat.toFixed(4)}, ${loc.lng.toFixed(4)}<br>
        <em>${loc.desc}</em>
      `);
  });
});

function toggleManualForm() {
  const formContainer = document.getElementById('manualFormContainer');
  formContainer.classList.toggle('visible');
  formContainer.classList.toggle('hidden');
}




// ===== Fim do mapa =====