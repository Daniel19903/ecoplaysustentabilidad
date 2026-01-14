// variavel de controle do jogo
let score = 0;
let recycledItems = 0;
let totalItems = 5; // Total de itens para reciclar

// Atualizar pontucão e progresso
function updateScore() {
 document.getElementById("score").textContent = "Pontos: " + score; 
 document.getElementById("progress").textContent = "Itens reciclados: " + recycledItems + " / " + totalItems;
 }   

 // inicio do arraste 
  function starDrag(ev) {
    ev.dataTransFer.SetDate ("type", ev.target.dataset.type);
    ev.dataTransFer.SetDate ("elmentId", ev.target.src);  // indentifica o item
    }

    // soltar o item
    function allowDrop(ev) {
        ev.preventDefault();
    }

    // soltar o item na lixeira
    function drop(ev) {
        ev.preventDefault();
        const itemType = ev.dataTransfer.getData("type");
        const binType = ev.target.dataset.type;
        const itemId = ev.dataTransfer.getData("elementId");
        if (itemType === binType) {
            score += 10;
            recycledItems += 1;
            ev.target.appendChild(document.getElementById(itemId));
            alert("Reciclado com sucesso!");
        } else {
            score -= 5;
            alert("Tipo incorreto! Tente novamente.");
        }
        updateScore();
    }

// Inicializar o jogo
function initGame() {
    updateScore();
    // Adicionar mais itens recicláveis conforme necessário
}
initGame();

    