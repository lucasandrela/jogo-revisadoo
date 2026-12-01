// fractionquest.js - O Script Principal do Jogo de Frações com Gamificação Completa

// ==========================================
// CONFIGURAÇÃO DOS NÍVEIS (Fases 1 a 10)
// ==========================================
const phaseTemplates = [
  {
    id: 1,
    title: "Preencha exatamente 3/4 do túnel!",
    target: 3/4,
    targetLabel: "3/4",
    slots: 4,
    pieces: [
      {n:1,d:2,val:0.5},
      {n:1,d:4,val:0.25},
      {n:1,d:4,val:0.25},
      {n:2,d:8,val:0.25},
      {n:1,d:8,val:0.125}
    ],
    hint: "Dica: 3/4 é igual a 0,75. Tente combinar 1/2 com outra peça!",
    dialog: "Silas: Esse túnel precisa ficar perfeito. 3/4 de terra resolvem!",
    isQuiz: false
  },
  {
    id: 2,
    title: "Preencha exatamente 1/2 do túnel!",
    target: 1/2,
    targetLabel: "1/2",
    slots: 4,
    pieces: [
      {n:1,d:4,val:0.25},
      {n:1,d:4,val:0.25},
      {n:1,d:8,val:0.125},
      {n:3,d:8,val:0.375},
      {n:1,d:8,val:0.125}
    ],
    hint: "Dica: 1/2 é metade! Duas frações de 1/4 somam 1/2.",
    dialog: "Silas: Metade de um túnel já ajuda a me esconder do sol!",
    isQuiz: false
  },
  {
    id: 3,
    title: "Preencha exatamente 5/8 do túnel!",
    target: 5/8,
    targetLabel: "5/8",
    slots: 5,
    pieces: [
      {n:1,d:2,val:0.5},
      {n:1,d:8,val:0.125},
      {n:2,d:8,val:0.25},
      {n:3,d:8,val:0.375},
      {n:1,d:4,val:0.25}
    ],
    hint: "Dica: Lembre-se que 1/2 é igual a 4/8. Junte com 1/8!",
    dialog: "Silas: 5/8 parece um pouco complexo, mas você consegue somar!",
    isQuiz: false
  },
  {
    id: 4,
    title: "Preencha exatamente 7/8 do túnel!",
    target: 7/8,
    targetLabel: "7/8",
    slots: 6,
    pieces: [
      {n:1,d:2,val:0.5},
      {n:1,d:4,val:0.25},
      {n:1,d:8,val:0.125},
      {n:3,d:8,val:0.375},
      {n:2,d:4,val:0.5}
    ],
    hint: "Dica: 7/8 é quase o túnel todo! Falta apenas 1/8.",
    dialog: "Silas: Quase cheio! Vamos tapar 7/8 deste buraco!",
    isQuiz: false
  },
  {
    id: 5,
    title: "DESAFIO 1: Mini Quiz de Frações!",
    isQuiz: true,
    questions: [
      {
        question: "Qual fração representa a parte pintada de um círculo dividido em 4 partes iguais onde 3 estão pintadas?",
        options: ["1/4", "3/4", "4/3", "2/4"],
        answer: 1,
        explanation: "Isso mesmo! 3 partes de 4 é representado por 3/4."
      },
      {
        question: "Se somarmos 1/3 + 1/3, qual o resultado?",
        options: ["2/6", "1/6", "2/3", "1/3"],
        answer: 2,
        explanation: "Correto! Na soma de denominadores iguais, somamos os numeradores: 1 + 1 = 2, mantendo o 3."
      },
      {
        question: "Qual fração é equivalente a 1/2?",
        options: ["2/4", "1/3", "3/8", "2/3"],
        answer: 0,
        explanation: "Perfeito! 2/4 simplificado por 2 é exatamente igual a 1/2."
      }
    ]
  },
  {
    id: 6,
    title: "Preencha exatamente 2/3 do túnel!",
    target: 2/3,
    targetLabel: "2/3",
    slots: 5,
    pieces: [
      {n:1,d:3,val:1/3},
      {n:1,d:3,val:1/3},
      {n:1,d:6,val:1/6},
      {n:2,d:6,val:1/3},
      {n:1,d:2,val:0.5},
      {n:1,d:6,val:1/6}
    ],
    hint: "Dica: 1/3 + 1/3 = 2/3. Ou junte frações equivalentes com denominador 6!",
    dialog: "Silas: Cuidado, agora o túnel tem fatias de 3 e 6 partes!",
    isQuiz: false
  },
  {
    id: 7,
    title: "Preencha exatamente 5/6 do túnel!",
    target: 5/6,
    targetLabel: "5/6",
    slots: 6,
    pieces: [
      {n:1,d:2,val:0.5},
      {n:1,d:3,val:1/3},
      {n:1,d:6,val:1/6},
      {n:2,d:6,val:1/3},
      {n:1,d:6,val:1/6}
    ],
    hint: "Dica: 1/2 (que é 3/6) + 1/3 (que é 2/6) somam 5/6!",
    dialog: "Silas: O túnel está muito longo. 5/6 é quase tudo!",
    isQuiz: false
  },
  {
    id: 8,
    title: "Preencha exatamente 3/5 do túnel!",
    target: 3/5,
    targetLabel: "3/5",
    slots: 5,
    pieces: [
      {n:1,d:5,val:0.2},
      {n:2,d:5,val:0.4},
      {n:1,d:10,val:0.1},
      {n:3,d:10,val:0.3},
      {n:1,d:5,val:0.2}
    ],
    hint: "Dica: 1/5 + 2/5 = 3/5. Fique atento aos quintos!",
    dialog: "Silas: Quintos são frações divertidas! 3/5 é o nosso alvo.",
    isQuiz: false
  },
  {
    id: 9,
    title: "DESAFIO 2: Super Quiz de Frações!",
    isQuiz: true,
    questions: [
      {
        question: "Qual fração é maior?",
        options: ["1/4", "1/2", "1/8", "1/3"],
        answer: 1,
        explanation: "Correto! Quando o numerador é 1 e o inteiro é o mesmo, um denominador menor representa uma parte maior."
      },
      {
        question: "Como simplificamos a fração 6/12?",
        options: ["3/4", "2/3", "1/2", "1/3"],
        answer: 2,
        explanation: "Ótimo! Dividindo o numerador e o denominador por 6, temos 1/2."
      },
      {
        question: "Se Silas tem 8 cenouras e comeu 1/4 delas. Quantas cenouras ele comeu?",
        options: ["2", "4", "1", "3"],
        answer: 0,
        explanation: "Exato! 1/4 de 8 é o mesmo que 8 dividido por 4, que dá 2!"
      }
    ]
  },
  {
    id: 10,
    title: "DESAFIO FINAL: A Grande Obra de Silas (3/4 + 1/8)!",
    target: 7/8,
    targetLabel: "7/8",
    slots: 8,
    pieces: [
      {n:1,d:2,val:0.5},
      {n:1,d:4,val:0.25},
      {n:1,d:8,val:0.125},
      {n:1,d:8,val:0.125},
      {n:3,d:8,val:0.375},
      {n:2,d:4,val:0.5},
      {n:1,d:8,val:0.125},
      {n:1,d:8,val:0.125}
    ],
    hint: "Dica: 3/4 + 1/8 = 6/8 + 1/8 = 7/8! Use a criatividade com os oitavos.",
    dialog: "Silas: Este é o maior túnel de todos! Demonstre que é um Mestre das Frações!",
    isQuiz: false
  }
];
let phases = phaseTemplates;
function shuffleRunItems(items) { return [...items].sort(() => Math.random() - 0.5); }
function buildRunPhases() {
  const targetVariants = {
    1:[[1,2],[3,4],[5,8]],
    2:[[1,2],[3,8]],
    3:[[5,8],[3,4]],
    4:[[3,4],[7,8],[1,1]],
    6:[[1,2],[2,3],[5,6]],
    7:[[2,3],[5,6],[1,1]],
    8:[[1,2],[3,5],[7,10]],
    10:[[3,4],[7,8],[1,1]]
  };
  return phaseTemplates.map(phase => {
    const runPhase = {...phase};
    if (phase.pieces) {
      runPhase.pieces = shuffleRunItems(phase.pieces.map(piece=>({...piece})));
      const target = shuffleRunItems(targetVariants[phase.id] || [[phase.target,1]])[0];
      runPhase.target = target[0] / target[1];
      runPhase.targetLabel = target[1] === 1 ? String(target[0]) : `${target[0]}/${target[1]}`;
      runPhase.title = `Preencha exatamente ${runPhase.targetLabel} do túnel!`;
      runPhase.hint = `Dica: some peças que formem ${runPhase.targetLabel}.`;
      runPhase.dialog = `Silas: Escolha peças, coloque-as no túnel e some até chegar a ${runPhase.targetLabel}!`;
    }
    if (phase.questions) {
      runPhase.questions = shuffleRunItems(phase.questions).map(question => {
        const correct = question.options[question.answer];
        const options = shuffleRunItems(question.options);
        return {...question, options, answer:options.indexOf(correct)};
      });
    }
    return runPhase;
  });
}

// ==========================================
// ESTADO GLOBAL DO JOGO
// ==========================================
let currentPhaseIndex = 0;
let score = 0;
let answerAttempts = 0;
let correctAnswers = 0;
let xp = 0;
let level = 1;
let lives = 3;
let selectedPieceIndex = null;
let tunnelPieces = [];
let usedPieceIndices = new Set();
let combo = 1;
let maxCombo = 1;
let phaseStars = Array(phases.length).fill(0);
let phaseCompleted = Array(phases.length).fill(false);
let hintActive = false;
let hintUsed = false;

// Relacionados ao Quiz
let currentQuizQuestionIndex = 0;
let quizScore = 0;
let quizQuestions = [];
let quizAnswered = false;

// ==========================================
// AUDIO SYNTHESIZER (Web Audio API)
// Evita dependência de arquivos MP3 externos
// ==========================================
let audioCtx;

function playSound(type) {
  if (window.__kidsSoundOn === false) return;
  if (!audioCtx && navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
  try {
    audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    const now = audioCtx.currentTime;

    if (type === 'select') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(300, now);
      osc.frequency.exponentialRampToValueAtTime(600, now + 0.1);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (type === 'correct') {
      // Arpejo feliz
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.1); // E5
      osc.frequency.setValueAtTime(783.99, now + 0.2); // G5
      osc.frequency.setValueAtTime(1046.50, now + 0.3); // C6
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.5);
      osc.start(now);
      osc.stop(now + 0.5);
    } else if (type === 'fail') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.linearRampToValueAtTime(110, now + 0.4);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.4);
      osc.start(now);
      osc.stop(now + 0.4);
    } else if (type === 'lvlup') {
      // Som festivo
      osc.type = 'square';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.2);
      osc.frequency.exponentialRampToValueAtTime(1760, now + 0.4);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.6);
      osc.start(now);
      osc.stop(now + 0.6);
    } else if (type === 'quiz_correct') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(600, now);
      osc.frequency.exponentialRampToValueAtTime(900, now + 0.15);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.2);
    }
  } catch (e) {
    console.log("AudioContext blocked or unsupported", e);
  }
}

// ==========================================
// SISTEMA DE PARTÍCULAS (Canvas)
// ==========================================
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 8 + 4;
    this.speedX = Math.random() * 6 - 3;
    this.speedY = Math.random() * -6 - 2;
    this.gravity = 0.15;
    this.color = color;
    this.alpha = 1;
    this.decay = Math.random() * 0.015 + 0.01;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.speedY += this.gravity;
    this.alpha -= this.decay;
  }
  draw() {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

let particleFrame = null;
function spawnExplosion(x, y, colors = ['#FFD700', '#FF9500', '#00FFC8', '#FFF']) {
  for (let i = 0; i < 40; i++) {
    const color = colors[Math.floor(Math.random() * colors.length)];
    particles.push(new Particle(x, y, color));
  }
  // religa o loop de animação só quando há partículas
  if (!particleFrame) particleFrame = requestAnimationFrame(animateParticles);
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  // percorre de trás para frente: remover durante o forEach fazia pular partículas
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.update();
    p.draw();
    if (p.alpha <= 0) particles.splice(i, 1);
  }
  // sem partículas, o loop para (economiza bateria no celular)
  particleFrame = particles.length ? requestAnimationFrame(animateParticles) : null;
}

// ==========================================
// CONTROLE DE FLUXO DE TELAS
// ==========================================
function showScreen(screenId) {
  document.querySelectorAll('.overlay.show').forEach(node => node.classList.remove('show'));
  GameSession.cancel();
  document.querySelectorAll('.screen').forEach(scr => scr.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
  playSound('select');
}

function goToIntro() {
  showScreen('screen-intro');
}

function restartGame() {
  phases = buildRunPhases();
  currentPhaseIndex = 0;
  score = 0;
  answerAttempts = 0;
  correctAnswers = 0;
  xp = 0;
  level = 1;
  phaseStars = Array(phases.length).fill(0);
  phaseCompleted = Array(phases.length).fill(false);
  combo = 1;
  maxCombo = 1;

  saveProgress();
  startPhase(0);
}

// ==========================================
// MOTOR DE INICIALIZAÇÃO DE FASE
// ==========================================
function startPhase(idx) {
  currentPhaseIndex = idx;
  const phase = phases[idx];

  if (phase.isQuiz) {
    startQuiz(phase);
  } else {
    initGamePhase(phase);
  }
}

// ==========================================
// TELA DO JOGO: LÓGICA E RENDERIZAÇÃO
// ==========================================
function initGamePhase(phase) {
  showScreen('screen-game');

  // Configurar Informações Gerais
  document.getElementById('hud-phase-label').textContent = `FASE ${currentPhaseIndex + 1}`;
  document.getElementById('hud-phase-title').textContent = 'Some as peças até alcançar o objetivo!';
  document.getElementById('hud-target-fraction').textContent = phase.targetLabel;
  document.getElementById('prog-target').textContent = phase.targetLabel;
  document.getElementById('hud-score').textContent = score;

  // Silas fala no início
  setSilasDialog(`Silas: Escolha peças, coloque-as no túnel e some até chegar a ${phase.targetLabel}!`);

  // Configurar Vidas
  lives = 3;
  renderLives();

  // Configurar Peças e Slots do Túnel
  tunnelPieces = [];
  usedPieceIndices.clear();
  selectedPieceIndex = null;
  hintActive = false;
  hintUsed = false;
  updateHintUI();

  renderTunnel();
  renderInventory();

  // Configurar Combo Badge
  updateComboBadge();
}


function setSilasDialog(txt, stickerName = null) {
  const dialog = document.getElementById('mascot-dialog');
  dialog.replaceChildren();
  if (stickerName) dialog.appendChild(GameStickers.create(stickerName));
  dialog.appendChild(document.createTextNode(txt));
}

function renderLives() {
  const row = document.getElementById('lives-row');
  GameHearts.render(row, lives);
}

let activeInventoryDrag = null;
let suppressClickFromDrag = false;

document.addEventListener('click', event => {
  if (!suppressClickFromDrag) return;
  suppressClickFromDrag = false;
  event.preventDefault();
  event.stopImmediatePropagation();
}, true);

function getEmptyTunnelSlotAt(x, y) {
  const target = document.elementFromPoint(x, y);
  const slot = target?.closest('#tunnel-slots .tunnel-slot');
  if (!slot) return null;

  const slotIndex = Number(slot.dataset.slotIndex);
  if (!Number.isInteger(slotIndex) || tunnelPieces[slotIndex] !== undefined) return null;
  return slot;
}

function stopInventoryDrag(drag) {
  document.removeEventListener('pointermove', handleInventoryPointerMove);
  document.removeEventListener('pointerup', handleInventoryPointerUp);
  document.removeEventListener('pointercancel', handleInventoryPointerCancel);
  drag.source.classList.remove('dragging');
  drag.target?.classList.remove('drop-target');
  drag.preview?.remove();
  if (activeInventoryDrag === drag) activeInventoryDrag = null;
}

function handleInventoryPointerMove(event) {
  const drag = activeInventoryDrag;
  if (!drag || event.pointerId !== drag.pointerId) return;

  if (!drag.started) {
    const distance = Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY);
    if (distance < 8) return;

    drag.started = true;
    const rect = drag.source.getBoundingClientRect();
    const preview = drag.source.cloneNode(true);
    preview.classList.add('drag-preview');
    preview.setAttribute('aria-hidden', 'true');
    preview.tabIndex = -1;
    preview.style.width = `${rect.width}px`;
    preview.style.height = `${rect.height}px`;
    document.body.appendChild(preview);
    drag.preview = preview;
    drag.source.classList.add('dragging');
  }

  event.preventDefault();
  drag.preview.style.left = `${event.clientX}px`;
  drag.preview.style.top = `${event.clientY}px`;

  const nextTarget = getEmptyTunnelSlotAt(event.clientX, event.clientY);
  if (drag.target !== nextTarget) {
    drag.target?.classList.remove('drop-target');
    nextTarget?.classList.add('drop-target');
    drag.target = nextTarget;
  }
}

function finishInventoryPointer(event, allowDrop) {
  const drag = activeInventoryDrag;
  if (!drag || event.pointerId !== drag.pointerId) return;

  let destination = null;
  if (drag.started) {
    event.preventDefault();
    destination = allowDrop ? getEmptyTunnelSlotAt(event.clientX, event.clientY) : null;
    suppressClickFromDrag = true;
    window.setTimeout(() => { suppressClickFromDrag = false; }, 0);
  }

  stopInventoryDrag(drag);
  if (destination) {
    placePiece(Number(destination.dataset.slotIndex), drag.pieceIndex);
  }
}

function handleInventoryPointerUp(event) {
  finishInventoryPointer(event, true);
}

function handleInventoryPointerCancel(event) {
  finishInventoryPointer(event, false);
}

function beginInventoryPointerDrag(event, pieceIndex) {
  if (event.button !== 0 || activeInventoryDrag || usedPieceIndices.has(pieceIndex)) return;

  activeInventoryDrag = {
    pieceIndex,
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    source: event.currentTarget,
    started: false,
    preview: null,
    target: null
  };
  event.currentTarget.setPointerCapture?.(event.pointerId);

  document.addEventListener('pointermove', handleInventoryPointerMove, { passive: false });
  document.addEventListener('pointerup', handleInventoryPointerUp);
  document.addEventListener('pointercancel', handleInventoryPointerCancel);
}

function renderInventory() {
  const phase = phases[currentPhaseIndex];
  const el = document.getElementById('inventory-slots');
  el.innerHTML = '';

  // Encontra a peça recomendada pela dica
  const hintIdx = hintActive ? findHintPieceIndex() : null;

  phase.pieces.forEach((piece, i) => {
    const div = document.createElement('button');
    div.type = 'button';
    div.className = 'inv-piece';
    div.disabled = usedPieceIndices.has(i);
    div.title = 'Clique para selecionar ou arraste para o túnel';
    div.setAttribute('aria-label', `Peça ${piece.n}/${piece.d}; clique para selecionar ou arraste para o túnel`);
    div.setAttribute('aria-pressed', String(selectedPieceIndex === i));

    if (usedPieceIndices.has(i)) {
      div.classList.add('used');
    } else if (selectedPieceIndex === i) {
      div.classList.add('selected');
    }

    // Aplica classes de destaque ou escurecimento da dica
    if (hintActive && !usedPieceIndices.has(i)) {
      if (i === hintIdx) {
        div.classList.add('hint-focus');
      } else {
        div.classList.add('hint-dimmed');
      }
    }

    div.innerHTML = `
      <div class="frac">
        <span class="num">${piece.n}</span>
        <span class="bar"></span>
        <span class="den">${piece.d}</span>
      </div>
    `;

    div.onpointerdown = event => beginInventoryPointerDrag(event, i);
    div.onclick = () => selectPiece(i);
    el.appendChild(div);
  });
}

function selectPiece(i) {
  if (usedPieceIndices.has(i)) return;
  playSound('select');

  if (selectedPieceIndex === i) {
    selectedPieceIndex = null;
    setSilasDialog(phases[currentPhaseIndex].dialog || "Silas: Vamos preencher o túnel!");
  } else {
    selectedPieceIndex = i;
    const piece = phases[currentPhaseIndex].pieces[i];
    setSilasDialog(`Silas: Você selecionou a peça de terra ${piece.n}/${piece.d}! Agora toque num espaço vazio do túnel.`);
  }

  renderInventory();
  renderTunnel();
}

function renderTunnel() {
  const phase = phases[currentPhaseIndex];
  const el = document.getElementById('tunnel-slots');
  el.innerHTML = '';

  for (let i = 0; i < phase.slots; i++) {
    const slot = document.createElement('div');
    slot.dataset.slotIndex = String(i);
    const piece = tunnelPieces[i];

    if (piece !== undefined) {
      slot.className = 'tunnel-slot';
      
      const inner = document.createElement('div');
      inner.className = 'piece-in-tunnel';
      inner.innerHTML = `
        <div class="frac">
          <span class="num">${piece.n}</span>
          <span class="bar"></span>
          <span class="den">${piece.d}</span>
        </div>
      `;

      const rm = document.createElement('button');
      rm.type = 'button';
      rm.setAttribute('aria-label', `Retirar peça ${piece.n}/${piece.d}`);
      rm.className = 'remove-btn';
      rm.textContent = '×';
      rm.onclick = (e) => {
        e.stopPropagation();
        removePiece(i);
      };

      inner.appendChild(rm);
      slot.appendChild(inner);
    } else {
      slot.className = 'tunnel-slot';
      if (selectedPieceIndex !== null) {
        slot.classList.add('target-highlight');
        slot.innerHTML = `<span class="arrow-hint">↓</span>`;
      }
      slot.setAttribute('role', 'button');
      slot.tabIndex = 0;
      slot.setAttribute('aria-label', `Espaço ${i + 1}: colocar a peça selecionada`);
      slot.onkeydown = event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); placePiece(i); } };
      slot.onclick = () => placePiece(i);
    }
    el.appendChild(slot);
  }

  updateProgress();
}

function placePiece(slotIdx, pieceIndex = selectedPieceIndex) {
  if (pieceIndex === null || pieceIndex === undefined || usedPieceIndices.has(pieceIndex)) return;
  if (tunnelPieces[slotIdx] !== undefined) return;
  playSound('select');

  const phase = phases[currentPhaseIndex];
  const pieceInfo = phase.pieces[pieceIndex];

  tunnelPieces[slotIdx] = {
    n: pieceInfo.n,
    d: pieceInfo.d,
    val: pieceInfo.val,
    srcIndex: pieceIndex
  };

  usedPieceIndices.add(pieceIndex);
  selectedPieceIndex = null;

  renderInventory();
  renderTunnel();
}

function removePiece(slotIdx) {
  playSound('select');
  const piece = tunnelPieces[slotIdx];
  if (piece) {
    usedPieceIndices.delete(piece.srcIndex);
    delete tunnelPieces[slotIdx];
  }
  renderTunnel();
  renderInventory();
}

function updateProgress() {
  const phase = phases[currentPhaseIndex];
  let currentVal = 0;

  for (let i = 0; i < phase.slots; i++) {
    if (tunnelPieces[i]) {
      currentVal += tunnelPieces[i].val;
    }
  }

  // Fração textual simplificada do progresso
  document.getElementById('prog-fraction').textContent = formatFrac(currentVal);

  const pct = Math.min(Math.round(currentVal * 100), 100);
  document.getElementById('progress-fill').style.width = pct + '%';
  document.getElementById('progress-pct').textContent = `${formatFrac(currentVal)} de 1 • alvo ${phase.targetLabel}`;
  document.getElementById('progress-fill').classList.toggle('over-target', currentVal > phase.target + 1e-9);

  // Reposiciona o marcador do alvo
  const targetPct = phase.target * 100;
  document.getElementById('progress-marker').style.left = `calc(${targetPct}% - 2px)`;
}

function resetTunnel() {
  playSound('select');
  tunnelPieces = [];
  usedPieceIndices.clear();
  selectedPieceIndex = null;
  renderTunnel();
  renderInventory();
}

// ==========================================
// VERIFICAÇÃO DE RESPOSTAS E PONTUAÇÃO
// ==========================================
function checkAnswer() {
  if (document.querySelector('.overlay.show') || GamePrefs.paused) return;
  const phase = phases[currentPhaseIndex];
  let currentVal = 0;
  let count = 0;

  for (let i = 0; i < phase.slots; i++) {
    if (tunnelPieces[i]) {
      currentVal += tunnelPieces[i].val;
      count++;
    }
  }

  if (count === 0) {
    setSilasDialog("Silas: Ei! O túnel está vazio. Coloque terra nele!");
    return;
  }

  const diff = Math.abs(currentVal - phase.target);
  const attemptSummary = `Sua soma foi ${formatFrac(currentVal)} e o objetivo era ${phase.targetLabel}.`;
  const moleImg = document.getElementById('mascot-game');
  answerAttempts++;

  if (diff < 0.005) {
    // ACERTOU!
    playSound('correct');

    // Explosão de confetes no Silas
    const rect = moleImg.getBoundingClientRect();
    spawnExplosion(rect.left + rect.width/2, rect.top + rect.height/2);

    moleImg.className = 'mascot-game celebrate';
    
    correctAnswers++;
    const earnedStars = lives;

    phaseStars[currentPhaseIndex] = Math.max(phaseStars[currentPhaseIndex], earnedStars);
    phaseCompleted[currentPhaseIndex] = true;

    // Concessão de Pontos e XP
    const finalPts = GameScore.pointsPerAnswer;
    score = GameScore.add(score);
    document.getElementById('hud-score').textContent = score;
    
    // Animação de XP
    const earnedXp = 40 + (earnedStars * 15);
    giveXP(earnedXp);

    // Sistema de Combo
    combo++;
    if (combo > maxCombo) maxCombo = combo;
    updateComboBadge();

    const fractionSum = tunnelPieces
      .filter(Boolean)
      .map(piece => `${piece.n}/${piece.d}`)
      .join(' + ');

    // Mostra Overlay de Sucesso
    document.getElementById('ov-emoji').textContent = '✓';
    document.getElementById('ov-label').textContent = 'TÚNEL COMPLETO';
    document.getElementById('ov-title').textContent = 'Enigma resolvido!';
    document.getElementById('ov-msg').textContent = `${fractionSum} = ${formatFrac(currentVal)}. Você ganhou ${finalPts} pontos.`;
    
    saveProgress();

    // Mostrar overlay de sucesso
    const ov = document.getElementById('overlay-correct');
    ov.classList.add('show');

  } else {
    // ERROU!
    playSound('fail');
    moleImg.className = 'mascot-game sad';
    setTimeout(() => {
      moleImg.className = 'mascot-game';
    }, 1200);

    lives--;
    renderLives();
    // Quebra o combo
    combo = 1;
    updateComboBadge();

    const exceededTarget = currentVal > phase.target;
    const encouragement = exceededTarget ? 'Retire ou troque uma peça.' : 'Acrescente ou troque uma peça.';
    const failTitle = document.getElementById('fail-title');
    const failAction = document.getElementById('btn-fail-action');

    document.getElementById('fail-label').textContent = lives > 0 ? 'TÚNEL INCOMPLETO' : 'FASE NÃO CONCLUÍDA';
    failTitle.textContent = lives > 0 ? 'Quase lá!' : 'Vamos tentar de novo?';
    document.getElementById('fail-msg').textContent = lives > 0
      ? `${attemptSummary}\n${encouragement} Depois, tente novamente.`
      : `${attemptSummary}\nOs corações acabaram. Vamos tentar esta fase de novo.`;
    failAction.textContent = lives > 0 ? 'AJUSTAR AS PEÇAS' : 'TENTAR ESTA FASE DE NOVO';

    setSilasDialog(exceededTarget
      ? `Silas: Opa! A soma passou do objetivo. ${attemptSummary}`
      : `Silas: Falta um pouquinho. ${attemptSummary}`);

    document.getElementById('overlay-fail').classList.add('show');
    failAction.focus();
  }
}

function handleFailAction() {
  if (lives <= 0) {
    resetPhase();
    return;
  }

  document.getElementById('overlay-fail').classList.remove('show');
  document.getElementById('mascot-game').className = 'mascot-game';
  document.getElementById('btn-dig').focus();
}


function resetPhase() {
  const overlayFail = document.getElementById('overlay-fail');
  
  if (overlayFail) overlayFail.classList.remove('show');
  
  const mascot = document.getElementById('mascot-game');
  if (mascot) mascot.className = 'mascot-game';
  
  // Garante que a tela do jogo está visível
  showScreen('screen-game');
  
  // Reseta a fase
  initGamePhase(phases[currentPhaseIndex]);
}

function nextPhase() {
  document.getElementById('overlay-correct').classList.remove('show');
  document.getElementById('mascot-game').className = 'mascot-game';

  // Verifica se há novas fases
  if (currentPhaseIndex < phases.length - 1) {
    currentPhaseIndex++;
    startPhase(currentPhaseIndex);
  } else {
    // FIM DE JOGO
    finishGame();
  }
}

function updateComboBadge() {
  const badge = document.getElementById('combo-badge');
  const count = document.getElementById('combo-count');
  
  if (combo > 1) {
    count.textContent = combo - 1;
    badge.classList.add('active');
  } else {
    badge.classList.remove('active');
  }
}

// ==========================================
// SISTEMA DE RECOMPENSA XP & LEVEL
// ==========================================
function giveXP(amount) {
  xp += amount;
  let nextXp = level * 100;
  
  if (xp >= nextXp) {
    xp -= nextXp;
    level++;
    playSound('lvlup');
    
    // Efeito visual flutuante de LEVEL UP
    showFloatingToast(`NÍVEL ${level}!`, 'crown');
  }
}

function showFloatingToast(txt, stickerName = null) {
  const toast = document.getElementById('floating-points');
  toast.replaceChildren();
  if (stickerName) toast.appendChild(GameStickers.create(stickerName));
  toast.appendChild(document.createTextNode(txt));
  toast.classList.add('animate');
  setTimeout(() => {
    toast.classList.remove('animate');
  }, 1000);
}

// ==========================================
// TELA DO MINI QUIZ INTERCALADO
// ==========================================
function startQuiz(phase) {
  showScreen('screen-quiz');
  quizQuestions = phase.questions;
  currentQuizQuestionIndex = 0;
  quizScore = 0;
  lives = 3;
  GameHearts.render(document.getElementById('quiz-lives-row'), lives);
  document.getElementById('quiz-score').textContent = score;
  
  renderQuizQuestion();
}

function renderQuizQuestion() {
  quizAnswered = false;
  document.getElementById('quiz-next').hidden = true;
  const q = quizQuestions[currentQuizQuestionIndex];
  
  document.getElementById('quiz-progress-txt').textContent = `Pergunta ${currentQuizQuestionIndex + 1} de ${quizQuestions.length}`;
  document.getElementById('quiz-question').innerHTML = `<strong>Silas pergunta:</strong><br>${q.question}`;
  
  const optionsDiv = document.getElementById('quiz-options');
  optionsDiv.innerHTML = '';
  
  const feedback = document.getElementById('quiz-feedback');
  feedback.style.display = 'none';

  q.options.forEach((opt, oIdx) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-opt-btn';
    btn.textContent = opt;
    btn.onclick = () => selectQuizOption(oIdx, btn);
    optionsDiv.appendChild(btn);
  });

  // Atualiza barra de progresso do quiz
  const pct = (currentQuizQuestionIndex / quizQuestions.length) * 100;
  document.getElementById('quiz-xp-fill').style.width = pct + '%';
}

function selectQuizOption(optIdx, clickedBtn) {
  if (quizAnswered) return;
  quizAnswered = true;
  answerAttempts++;
  const q = quizQuestions[currentQuizQuestionIndex];
  const explanation = q.explanation.replace(/^(Isso mesmo! |Correto! |Perfeito! |Ótimo! |Exato! )/, "");
  const allBtns = document.querySelectorAll('.quiz-opt-btn');
  
  // Desativa cliques adicionais
  allBtns.forEach(btn => btn.disabled = true);

  const feedback = document.getElementById('quiz-feedback');
  feedback.style.display = 'block';

  if (optIdx === q.answer) {
    // Acertou
    playSound('quiz_correct');
    clickedBtn.classList.add('correct');
    feedback.className = 'quiz-feedback success';
    feedback.textContent = `Muito bem! ${explanation}`;
    quizScore++;
    correctAnswers++;
  } else {
    // Errou
    playSound('fail');
    clickedBtn.classList.add('wrong');
    allBtns[q.answer].classList.add('correct');
    lives = Math.max(0, lives - 1);
    GameHearts.render(document.getElementById('quiz-lives-row'), lives);
    feedback.className = 'quiz-feedback fail';
    feedback.textContent = `Quase lá! A resposta correta é ${q.options[q.answer]}. ${explanation}`;
  }

  const next = document.getElementById('quiz-next');
  next.textContent = lives <= 0 ? 'REFAZER QUIZ' : (currentQuizQuestionIndex < quizQuestions.length - 1 ? 'PRÓXIMA PERGUNTA →' : 'CONCLUIR QUIZ');
  next.hidden = false;
  next.focus();
}

function nextQuizQuestion() {
  if (!quizAnswered) return;
  if (lives <= 0) {
    startQuiz(phases[currentPhaseIndex]);
    return;
  }
  currentQuizQuestionIndex++;
  if (currentQuizQuestionIndex < quizQuestions.length) renderQuizQuestion();
  else finishQuiz();
}

function finishQuiz() {
  // Conclui o quiz
  phaseCompleted[currentPhaseIndex] = true;
  
  // Estrelas baseadas nas respostas corretas
  const earnedStars = GameScore.stars(quizScore, quizQuestions.length);
  phaseStars[currentPhaseIndex] = Math.max(phaseStars[currentPhaseIndex], earnedStars);

  score = GameScore.add(score, quizScore);
  giveXP(50 + (quizScore * 20));
  document.getElementById('quiz-score').textContent = score;

  saveProgress();
  if (currentPhaseIndex < phases.length - 1) {
    currentPhaseIndex++;
    startPhase(currentPhaseIndex);
  } else {
    finishGame();
  }
}

function skipQuiz() { goToIntro(); }

// ==========================================
// TELA FINAL DE RESULTADOS
// ==========================================
function finishGame() {
  showScreen('screen-result');

  document.getElementById('result-score').textContent = score;
  document.getElementById('result-level').textContent = level;
  document.getElementById('result-max-combo').textContent = maxCombo + 'x';
  const accuracy = GameScore.accuracy(correctAnswers, answerAttempts);
  const earnedStars = GameScore.stars(correctAnswers, answerAttempts);
  document.getElementById('result-accuracy').textContent = `${accuracy}%`;
  GameStars.render(document.getElementById('stars'), earnedStars);

  // Grade/Desempenho
  const gradeVal = document.getElementById('result-grade-val');
  if (earnedStars === 3) {
    GameStickers.render(gradeVal, 'medal-gold', 'Mestre Lendário das Frações!');
    gradeVal.style.color = "#FFD700";
  } else if (earnedStars === 2) {
    GameStickers.render(gradeVal, 'medal-silver', 'Excelente Matemático!');
    gradeVal.style.color = "#00FFC8";
  } else {
    GameStickers.render(gradeVal, 'seedling', 'Continue treinando. Você está aprendendo!');
    gradeVal.style.color = "#FFF";
  }

}

// ==========================================
// MÉTODOS AUXILIARES E FORMATADORES
// ==========================================
function formatFrac(val) {
  const tolerance = 0.005;
  
  // Procura uma fração simples com denominador de 1 a 16
  for (let d = 1; d <= 16; d++) {
    const n = Math.round(val * d);
    if (Math.abs(n / d - val) < tolerance) {
      if (n === 0) return "0";
      if (n === d) return "1";
      return `${n}/${d}`;
    }
  }
  
  // Caso não encontre fração simples, retorna decimal limpo
  return val.toFixed(2);
}

// ==========================================
// TELA INICIAL
// ==========================================
// Garante o AudioContext ativo ao primeiro clique no body
document.body.addEventListener('click', () => {
  if (audioCtx?.state === 'suspended') {
    audioCtx.resume();
  }
}, { once: true });

// ==========================================
// SISTEMA DE DICA PROGRESSIVA
// ==========================================
function updateHintUI() {
  document.querySelector('.progress-section').classList.toggle('is-locked', !hintActive);
  document.querySelector('.progress-track').style.display = 'block';
  document.querySelector('.progress-label-top').style.display = 'block';
}
function toggleHint() {
  if (hintActive) {
    hintActive = false;
    setSilasDialog(phases[currentPhaseIndex].dialog || "Silas: Vamos resolver esta fração!");
  } else {
    hintActive = true;
    hintUsed = true;
    playSound('select');
    
    // Encontra a peça correta
    const hintIdx = findHintPieceIndex();
    if (hintIdx !== null) {
      const piece = phases[currentPhaseIndex].pieces[hintIdx];
      setSilasDialog(`Silas: Uma possibilidade é a peça ${piece.n}/${piece.d}. ${phaseHintText()}`, 'hint');
    } else {
      setSilasDialog(`Silas: O túnel atual não pode ser completado com as peças restantes. Use o Lixo para recomeçar!`, 'trash');
    }
  }
  updateHintUI();
  renderInventory();
}

document.addEventListener('kids:hint-requested', () => {
  if (!document.getElementById('screen-game').classList.contains('active') || phases[currentPhaseIndex]?.isQuiz) return;
  if (!hintActive) toggleHint();
});

function findHintPieceIndex() {
  const phase = phases[currentPhaseIndex];
  if (!phase || phase.isQuiz) return null;
  
  // Calcula o valor atualmente colocado no túnel
  let currentVal = 0;
  for (let i = 0; i < phase.slots; i++) {
    if (tunnelPieces[i]) {
      currentVal += tunnelPieces[i].val;
    }
  }
  
  const neededVal = phase.target - currentVal;
  if (neededVal <= 0.001) return null; // Já preenchido ou excedido
  
  // Encontra os índices das peças que ainda não foram usadas
  const unusedIndices = [];
  phase.pieces.forEach((p, idx) => {
    if (!usedPieceIndices.has(idx)) {
      unusedIndices.push(idx);
    }
  });
  
  // Busca um subconjunto de peças não usadas que somam exatamente neededVal
  const n = unusedIndices.length;
  let bestSubset = null;
  
  for (let i = 1; i < (1 << n); i++) {
    let sum = 0;
    const subset = [];
    for (let j = 0; j < n; j++) {
      if ((i & (1 << j)) !== 0) {
        const idx = unusedIndices[j];
        sum += phase.pieces[idx].val;
        subset.push(idx);
      }
    }
    if (Math.abs(sum - neededVal) < 0.005) {
      bestSubset = subset;
      break;
    }
  }
  
  if (bestSubset && bestSubset.length > 0) {
    // Prioriza peça 2/6 se estiver na fase 6 e no subset para destacar especificamente a peça 2/6 conforme o prompt
    const priorityIndex = bestSubset.find(idx => {
      const p = phase.pieces[idx];
      return p.n === 2 && p.d === 6;
    });
    if (priorityIndex !== undefined) return priorityIndex;
    
    return bestSubset[0];
  }
  

  return null;
}

// Inicialização — começa na tela de introdução
window.addEventListener('DOMContentLoaded', () => {
  restoreProgress();
  showScreen('screen-intro');
});


function phaseHintText() { return phases[currentPhaseIndex].hint.replace('Dica: ', ''); }
window.getGameHint = () => phases[currentPhaseIndex].isQuiz ? 'Leia as opções. Pense no tamanho das partes, além dos números.' : phaseHintText();

function saveProgress() {
  const progress = {score, xp, level, currentPhaseIndex, phaseStars, phaseCompleted, combo, maxCombo};
  GameStore.setItem('amigosDoSilas.silas.progress.v1', JSON.stringify(progress));
  GameStore.setItem('amigosDoSilas.silas.completed', String(phaseCompleted.every(Boolean)));
}
function restoreProgress() {
  try {
    const data = JSON.parse(GameStore.getItem('amigosDoSilas.silas.progress.v1'));
    if (!data || !Array.isArray(data.phaseStars) || data.phaseStars.length !== phases.length || !Array.isArray(data.phaseCompleted) || data.phaseCompleted.length !== phases.length) return;
    const integer = (value, fallback, max = 10000000) => Number.isInteger(value) && value >= 0 && value <= max ? value : fallback;
    phaseStars = data.phaseStars.map(s => integer(s, 0, 3));
    phaseCompleted = data.phaseCompleted.map((v, i) => v === true && phaseStars[i] > 0);
    score = integer(data.score, 0); xp = integer(data.xp, 0); level = Math.max(1, integer(data.level, 1));
    currentPhaseIndex = integer(data.currentPhaseIndex, 0, phases.length - 1);
    combo = Math.max(1, integer(data.combo, 1)); maxCombo = Math.max(1, integer(data.maxCombo, 1));
  } catch (_) { /* A new adventure remains available if saved data is invalid. */ }
}
