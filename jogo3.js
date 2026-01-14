// ===== Menu hamburguer e navegação =====
function toggleMenu() {
  const menu = document.getElementById('mainMenu');
  const icon = document.querySelector('.hamburger-menu');
  menu.classList.toggle('active');
  icon.classList.toggle('active');
}

function navigateTo(page) {
  document.body.style.transition = 'opacity .3s';
  document.body.style.opacity = '0.85';
  setTimeout(() => {
    window.location.href = page;
  }, 200);
}

// ===== Estado do jogo =====
let score = 0;
let level = 1;
const levelStep = 50;
const maxLevel = 20;
let currentMissionIndex = 0;
let playerName = "";
let canChoose = true;

// ===== Elementos =====
const scoreEl = document.getElementById('score');
const levelEl = document.getElementById('level');
const missionTextEl = document.getElementById('missionText');
const optionsContainer = document.getElementById('optionsContainer');
const feedbackEl = document.getElementById('feedback');
const nextBtn = document.getElementById('next-button');
const gameContainer = document.querySelector('.game-container');
const rankingContainer = document.getElementById('ranking');
const rankingList = document.getElementById('rankingList');

// ===== Missões difíceis e diversificadas (corrigidas) =====
const missions = [
  {
    text: "Qual é o principal gás responsável pelo efeito estufa?",
    options: [
      { text: "Dióxido de carbono (CO₂)", points: 10, feedback: "Correto! O CO₂ é o principal responsável pelo aquecimento global." },
      { text: "Oxigênio (O₂)", points: -5, feedback: "Não! O oxigênio não contribui para o efeito estufa." },
      { text: "Nitrogênio (N₂)", points: 0, feedback: "Quase! O nitrogênio é abundante, mas não é o vilão aqui." }
    ]
  },
  {
    text: "Qual prática agrícola ajuda a preservar o solo?",
    options: [
      { text: "Rotação de culturas", points: 10, feedback: "Perfeito! Essa técnica mantém o solo fértil e saudável." },
      { text: "Queimada controlada", points: -5, feedback: "Errado! Queimadas degradam o solo." },
      { text: "Uso excessivo de fertilizantes químicos", points: 0, feedback: "Cuidado! Isso pode causar contaminação." }
    ]
  },
  {
    text: "Qual fonte de energia é considerada renovável?",
    options: [
      { text: "Solar", points: 10, feedback: "Sim! Energia solar é limpa e inesgotável." },
      { text: "Carvão mineral", points: -5, feedback: "Não! O carvão é fóssil e poluente." },
      { text: "Gás natural", points: 0, feedback: "Quase! É menos poluente, mas ainda não renovável." }
    ]
  },
  {
    text: "O que significa biodiversidade?",
    options: [
      { text: "Variedade de espécies em um ecossistema", points: 10, feedback: "Correto! Biodiversidade é essencial para o equilíbrio ambiental." },
      { text: "Quantidade de árvores em uma floresta", points: 0, feedback: "Não exatamente. Biodiversidade vai além das plantas." },
      { text: "Número de animais em extinção", points: -5, feedback: "Errado! Isso é uma consequência da perda de biodiversidade." }
    ]
  },
  {
    text: "Qual atitude reduz o consumo de plástico?",
    options: [
      { text: "Usar sacolas reutilizáveis", points: 10, feedback: "Excelente! Menos plástico, menos poluição." },
      { text: "Comprar garrafas PET diariamente", points: -5, feedback: "Não! Isso aumenta o consumo de plástico." },
      { text: "Descartar plástico no lixo comum", points: 0, feedback: "Quase! O ideal é reciclar." }
    ]
  },
  {
    text: "Qual é o principal objetivo do Acordo de Paris?",
    options: [
      { text: "Limitar o aquecimento global a menos de 2°C", points: 10, feedback: "Correto! Esse é o objetivo central do acordo." },
      { text: "Eliminar todas as emissões de carbono até 2025", points: -5, feedback: "Não! Isso é irrealista no curto prazo." },
      { text: "Aumentar a produção de combustíveis fósseis", points: -5, feedback: "Errado! O acordo visa reduzir o uso de combustíveis fósseis." }
    ]
  },
  {
    text: "Qual é a principal causa do desmatamento na Amazônia?",
    options: [
      { text: "Expansão agrícola e pecuária", points: 10, feedback: "Correto! Essas atividades são as maiores responsáveis pelo desmatamento." },
      { text: "Turismo sustentável", points: -5, feedback: "Não! O turismo sustentável não causa desmatamento." },
      { text: "Construção de parques nacionais", points: -5, feedback: "Errado! Parques nacionais ajudam a preservar a floresta." }
    ]
  },
  {
    text: "Qual é o impacto dos oceanos na regulação do clima global?",
    options: [
      { text: "Absorvem CO₂ e calor, ajudando a regular o clima", points: 10, feedback: "Correto! Os oceanos desempenham um papel crucial na regulação climática." },
      { text: "Liberam grandes quantidades de metano", points: -5, feedback: "Não! Embora haja emissões naturais, a função principal é absorver CO₂ e calor." },
      { text: "Não têm impacto significativo no clima", points: -5, feedback: "Errado! Os oceanos são fundamentais para o equilíbrio climático." }
    ]
  },
  {
    text: "Qual é a importância das abelhas para o meio ambiente?",
    options: [
      { text: "Polinização de plantas, essencial para a produção de alimentos", points: 10, feedback: "Correto! As abelhas são vitais para a polinização." },
      { text: "Produção de mel apenas", points: -5, feedback: "Não! Embora produzam mel, sua função ecológica é muito mais importante." },
      { text: "Controle de pragas agrícolas", points: -5, feedback: "Errado! As abelhas não são usadas para controle de pragas." }
    ]
  },
  {
    text: "O que é economia circular?",
    options: [
      { text: "Modelo que visa reduzir, reutilizar e reciclar recursos", points: 10, feedback: "Correto! A economia circular promove a sustentabilidade." },
      { text: "Sistema de produção baseado em combustíveis fósseis", points: -5, feedback: "Não! Isso é o oposto da economia circular." },
      { text: "Crescimento econômico sem considerar o meio ambiente", points: -5, feedback: "Errado! A economia circular considera o impacto ambiental." }
    ]
  }
];

// ===== Início do jogo =====
function startGame() {
  const input = document.getElementById('playerInput');
  if (!input.value.trim()) {
    alert("Digite seu nome para começar!");
    return;
  }
  playerName = input.value.trim();
  document.querySelector('.player-name').style.display = 'none';
  gameContainer.style.display = 'block';
  loadMission();
  updateHUD();
}

// ===== Carrega missão =====
function loadMission() {
  if (currentMissionIndex >= missions.length) {
    endGame();
    return;
  }
  const mission = missions[currentMissionIndex];
  missionTextEl.textContent = mission.text;
  optionsContainer.innerHTML = '';
  feedbackEl.textContent = '';
  nextBtn.style.display = 'none';
  canChoose = true;

  mission.options.forEach((option, index) => {
    const btn = document.createElement('button');
    btn.className = 'option-button';
    btn.textContent = option.text;
    btn.onclick = () => chooseOption(index);
    optionsContainer.appendChild(btn);
  });
}

// ===== Escolha de opção =====
function chooseOption(index) {
  if (!canChoose) return;
  const mission = missions[currentMissionIndex];
  const option = mission.options[index];
  score += option.points;
  feedbackEl.textContent = option.feedback;
  currentMissionIndex++;
  updateLevel();
  updateHUD();
  nextBtn.style.display = 'inline-block';
  canChoose = false;
}

// ===== Próxima missão =====
function nextMission() {
  loadMission();
}

// ===== Atualiza nível =====
function updateLevel() {
  const newLevel = Math.min(Math.floor(score / levelStep) + 1, maxLevel);
  if (newLevel > level) {
    level = newLevel;
    alert(`🎉 Você alcançou o nível ${level}!`);
  }
}

// ===== Atualiza HUD =====
function updateHUD() {
  scoreEl.textContent = score;
  levelEl.textContent = level;
}

// ===== Final do jogo =====
function endGame() {
  gameContainer.style.display = 'none';
  saveRanking(playerName, score);
  showRanking();
}

// ===== Ranking =====
function saveRanking(name, score) {
  const ranking = JSON.parse(localStorage.getItem('ecoRanking')) || [];
  ranking.push({ name, score });
  ranking.sort((a, b) => b.score - a.score);
  localStorage.setItem('ecoRanking', JSON.stringify(ranking.slice(0, 5)));
}

function showRanking() {
  rankingContainer.style.display = 'block';
  const ranking = JSON.parse(localStorage.getItem('ecoRanking')) || [];
  rankingList.innerHTML = '';
  ranking.forEach((entry, index) => {
    const medal = index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : "⭐";
    const li = document.createElement('li');
    li.textContent = `${medal} ${entry.name} — ${entry.score} pontos`;
    rankingList.appendChild(li);
  });
}
