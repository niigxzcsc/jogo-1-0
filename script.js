// --------------------------------------------------
// Jogo da Memória com imagens (8 pares = 16 cartas)
// --------------------------------------------------

const cardArray = [
  { name: 'sol', img: 'https://plus.unsplash.com/premium_photo-1666739389097-4cb6f08a3077?q=80&w=1938&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { name: 'sol', img: 'https://plus.unsplash.com/premium_photo-1666739389097-4cb6f08a3077?q=80&w=1938&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },

  { name: 'lua', img: 'https://images.unsplash.com/photo-1546581262-27ce0abfa455?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { name: 'lua', img: 'https://images.unsplash.com/photo-1546581262-27ce0abfa455?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },

  { name: 'estrela', img: 'https://plus.unsplash.com/premium_photo-1666739389079-bcbf7ad95679?q=80&w=1938&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { name: 'estrela', img: 'https://plus.unsplash.com/premium_photo-1666739389079-bcbf7ad95679?q=80&w=1938&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },

  { name: 'coracao', img: 'https://plus.unsplash.com/premium_photo-1705734975305-63e6a597432a?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { name: 'coracao', img: 'https://plus.unsplash.com/premium_photo-1705734975305-63e6a597432a?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },

  { name: 'flor', img: 'https://images.unsplash.com/photo-1700212031699-45c913d65aa2?q=80&w=1944&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { name: 'flor', img: 'https://images.unsplash.com/photo-1700212031699-45c913d65aa2?q=80&w=1944&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },

  { name: 'gato', img: 'https://plus.unsplash.com/premium_photo-1707353401897-da9ba223f807?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { name: 'gato', img: 'https://plus.unsplash.com/premium_photo-1707353401897-da9ba223f807?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },

  { name: 'cachorro', img: 'https://plus.unsplash.com/premium_photo-1673514503558-e7ed72105d4d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { name: 'cachorro', img: 'https://plus.unsplash.com/premium_photo-1673514503558-e7ed72105d4d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },

  { name: 'uva', img: 'https://images.unsplash.com/photo-1728738228222-628cf902d223?q=80&w=747&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { name: 'uva', img: 'https://images.unsplash.com/photo-1728738228222-628cf902d223?q=80&w=747&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }
];

const grid = document.getElementById('grid');
const scoreSpan = document.getElementById('score');
const restartBtn = document.getElementById('restartBtn');

let cardsChosen = [];
let cardsChosenId = [];
let cardsWon = [];
let lockBoard = false;

function shuffle(array) {
  // Fisher-Yates shuffle
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function createBoard() {
  grid.innerHTML = '';
  cardsChosen = [];
  cardsChosenId = [];
  cardsWon = [];
  lockBoard = false;
  scoreSpan.textContent = '0';

  shuffle(cardArray);

  cardArray.forEach((card, index) => {
    const cardElement = document.createElement('div');
    cardElement.classList.add('card');
    cardElement.setAttribute('data-id', index);

    const front = document.createElement('div');
    front.classList.add('side', 'front');
    // imagem ficará no front
    front.innerHTML = `<img src="${card.img}" alt="${card.name}">`;

    const back = document.createElement('div');
    back.classList.add('side', 'back');
    back.textContent = '★'; // ícone/capa

    cardElement.appendChild(front);
    cardElement.appendChild(back);

    // inicialmente cartas viradas para trás (não mostrar front)
    // o flip será aplicado para mostrar front (rotaciona)
    grid.appendChild(cardElement);

    cardElement.addEventListener('click', flipCard);
  });
}

function flipCard() {
  if (lockBoard) return;
  const id = this.getAttribute('data-id');

  // evita clicar na mesma carta duas vezes
  if (cardsChosenId.includes(id)) return;

  this.classList.add('flip');
  cardsChosen.push(cardArray[id].name);
  cardsChosenId.push(id);

  if (cardsChosen.length === 2) {
    lockBoard = true;
    setTimeout(checkForMatch, 700);
  }
}

function checkForMatch() {
  const cards = document.querySelectorAll('.card');
  const [firstId, secondId] = cardsChosenId;
  const firstName = cardsChosen[0];
  const secondName = cardsChosen[1];

  if (firstName === secondName) {
    // par encontrado
    cards[firstId].classList.add('matched');
    cards[secondId].classList.add('matched');
    cards[firstId].removeEventListener('click', flipCard);
    cards[secondId].removeEventListener('click', flipCard);
    cardsWon.push(firstName);
    scoreSpan.textContent = cardsWon.length;
  } else {
    // vira de volta
    cards[firstId].classList.remove('flip');
    cards[secondId].classList.remove('flip');
  }

  // reset
  cardsChosen = [];
  cardsChosenId = [];
  lockBoard = false;

  // checar vitória
  if (cardsWon.length === cardArray.length / 2) {
    setTimeout(() => {
      alert('Parabéns! Você encontrou todos os pares! 🎉');
    }, 300);
  }
}

restartBtn.addEventListener('click', createBoard);

// criar tabuleiro na carga
createBoard();

