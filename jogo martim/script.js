const phaseTemplates = [
  {
    title: 'O Depósito de Raízes', challenge: 'Separe as raízes',
    question: 'Há 1 cesta de raízes. Cada pote recebe 1/2 cesta. Quantos potes serão preenchidos?',
    operation: '1 ÷ 1/2', dividend: '1', divisor: '1/2', inverse: '2/1',
    options: ['1 pote', '2 potes', '3 potes'], results: ['1', '2', '3'], unit: 'potes', answer: 1, jars: 2, food: 'carrot',
    speech: 'Cada pote recebe meia cesta. Quantos potes conseguimos encher?',
    explanation: '1 ÷ 1/2 = 1 × 2/1 = 2. Duas metades formam uma cesta inteira.'
  },
  {
    title: 'A Prateleira dos Cogumelos', challenge: 'Monte porções iguais',
    question: 'Martim tem 3/4 de uma cesta de cogumelos. Quantas porções de 1/4 cabem nela?',
    operation: '3/4 ÷ 1/4', dividend: '3/4', divisor: '1/4', inverse: '4/1',
    options: ['2 porções', '3 porções', '4 porções'], results: ['2', '3', '4'], unit: 'porções', answer: 1, jars: 3, food: 'mushroom',
    speech: 'Se cada porção vale um quarto, conte quantos quartos existem em três quartos.',
    explanation: '3/4 ÷ 1/4 = 3/4 × 4/1 = 3. Em 3/4 cabem exatamente três porções de 1/4.'
  },
  {
    title: 'O Cantinho das Amoras', challenge: 'Embale a colheita',
    question: 'Há 2/3 de uma cesta de amoras. Cada pacote leva 1/6 de cesta. Quantos pacotes podem ser feitos?',
    operation: '2/3 ÷ 1/6', dividend: '2/3', divisor: '1/6', inverse: '6/1',
    options: ['3 pacotes', '4 pacotes', '6 pacotes'], results: ['3', '4', '6'], unit: 'pacotes', answer: 1, jars: 4, food: '●',
    speech: 'Transforme os terços em sextos e as porções aparecerão.',
    explanation: '2/3 equivale a 4/6. Por isso, 2/3 ÷ 1/6 = 4 pacotes.'
  },
  {
    title: 'A Câmara das Nozes', challenge: 'Conte as porções e a parte que sobra',
    question: 'Um saco tem 5/6 da medida de nozes. Cada porção usa 1/3 da medida. Quantas porções cabem, incluindo a parte de uma porção?',
    operation: '5/6 ÷ 1/3', dividend: '5/6', divisor: '1/3', inverse: '3/1',
    options: ['1 1/2 porção', '2 porções', '2 1/2 porções'], results: ['1 1/2', '2', '2 1/2'], unit: 'porções', answer: 2, jars: 3, partial: true, food: '◆',
    speech: 'O resultado pode ter uma porção inteira e mais uma parte. Isso também vale!',
    explanation: '5/6 ÷ 1/3 = 5/6 × 3/1 = 15/6 = 5/2, ou 2 1/2 porções.'
  },
  {
    title: 'A Mesa dos Amigos', challenge: 'Prepare o lanche da turma',
    question: 'Silas, Bento e Clarice vão dividir igualmente 3/4 de um bolo. Que fração do bolo cada amigo receberá?',
    operation: '3/4 ÷ 3', dividend: '3/4', divisor: '3', inverse: '1/3',
    options: ['1/3 do bolo', '1/4 do bolo', '3/7 do bolo'], results: ['1/3', '1/4', '3/7'], unit: 'para cada amigo', answer: 1, jars: 3, food: '▰',
    speech: 'São três amigos e partes iguais. Qual será a porção de cada um?',
    explanation: '3/4 ÷ 3 = 3/4 × 1/3 = 3/12 = 1/4. Cada amigo recebe um quarto do bolo.'
  }
];

let phases = phaseTemplates;
const pick = values => values[Math.floor(Math.random() * values.length)];
function formatMixed(value) {
  if (Number.isInteger(value)) return String(value);
  return `${Math.floor(value)} 1/2`;
}
function shuffledChoices(options, results, correctValue) {
  const pairs = options.map((option, index) => ({option, result:results[index]})).sort(() => Math.random() - 0.5);
  return {options:pairs.map(item=>item.option), results:pairs.map(item=>item.result), answer:pairs.findIndex(item=>item.result===correctValue)};
}
function buildRunPhases() {
  const halfOrThird = pick([2,3]);
  const firstAnswer = halfOrThird;
  const first = shuffledChoices([`${firstAnswer-1} potes`,`${firstAnswer} potes`,`${firstAnswer+1} potes`],
    [String(firstAnswer-1),String(firstAnswer),String(firstAnswer+1)],String(firstAnswer));

  const sameDenominatorNumerator = pick([2,3,4]);
  const sameDenominator = pick([5,6,8]);
  const second = shuffledChoices([`${sameDenominatorNumerator-1} porções`,`${sameDenominatorNumerator} porções`,`${sameDenominatorNumerator+1} porções`],
    [String(sameDenominatorNumerator-1),String(sameDenominatorNumerator),String(sameDenominatorNumerator+1)],String(sameDenominatorNumerator));

  const [thirdN,thirdD,thirdPortionD] = pick([[2,3,6],[3,4,8],[3,5,10],[4,5,10]]);
  const thirdAnswer = thirdN * thirdPortionD / thirdD;
  const third = shuffledChoices([`${thirdAnswer-1} pacotes`,`${thirdAnswer} pacotes`,`${thirdAnswer+2} pacotes`],
    [String(thirdAnswer-1),String(thirdAnswer),String(thirdAnswer+2)],String(thirdAnswer));

  const [fourthN,fourthD,fourthPortionN,fourthPortionD] = pick([[5,6,1,3],[3,4,1,2],[7,8,1,4],[5,8,1,4]]);
  const fourthAnswer = fourthN/fourthD/(fourthPortionN/fourthPortionD);
  const fourthCorrect = formatMixed(fourthAnswer);
  const fourth = shuffledChoices([formatMixed(Math.floor(fourthAnswer)),fourthCorrect,formatMixed(Math.ceil(fourthAnswer))],
    [formatMixed(Math.floor(fourthAnswer)),fourthCorrect,formatMixed(Math.ceil(fourthAnswer))],fourthCorrect);

  const friends = pick([2,3,4]);
  const cakeN = pick([2,3,4]);
  const cakeD = pick([5,6,8]);
  const share = `${cakeN}/${cakeD*friends}`;
  const shareResults = [`${cakeN}/${cakeD*(friends+1)}`,share,`${cakeN+1}/${cakeD*friends}`];
  const fifth = shuffledChoices(shareResults.map(value=>`${value} do bolo`),shareResults,share);
  const base = phaseTemplates;

  return [
    {...base[0], question:`Há 1 cesta de raízes. Cada pote recebe 1/${halfOrThird} da cesta. Quantos potes serão preenchidos?`,
      operation:`1 ÷ 1/${halfOrThird}`, divisor:`1/${halfOrThird}`, inverse:`${halfOrThird}/1`, options:first.options, results:first.results, answer:first.answer, jars:firstAnswer,
      speech:`Cada pote recebe 1/${halfOrThird} da cesta. Quantos potes conseguimos encher?`, explanation:`1 ÷ 1/${halfOrThird} = ${firstAnswer}. Uma cesta inteira preenche ${firstAnswer} potes.`},
    {...base[1], question:`Martim tem ${sameDenominatorNumerator}/${sameDenominator} de uma cesta. Quantas porções de 1/${sameDenominator} cabem nela?`,
      operation:`${sameDenominatorNumerator}/${sameDenominator} ÷ 1/${sameDenominator}`, dividend:`${sameDenominatorNumerator}/${sameDenominator}`, divisor:`1/${sameDenominator}`,
      inverse:`${sameDenominator}/1`, options:second.options, results:second.results, answer:second.answer, jars:sameDenominatorNumerator,
      speech:`Conte quantas partes de 1/${sameDenominator} existem em ${sameDenominatorNumerator}/${sameDenominator}.`, explanation:`${sameDenominatorNumerator}/${sameDenominator} ÷ 1/${sameDenominator} = ${sameDenominatorNumerator}.`},
    {...base[2], question:`Há ${thirdN}/${thirdD} de uma cesta. Cada pacote leva 1/${thirdPortionD}. Quantos pacotes podem ser feitos?`,
      operation:`${thirdN}/${thirdD} ÷ 1/${thirdPortionD}`, dividend:`${thirdN}/${thirdD}`, divisor:`1/${thirdPortionD}`, inverse:`${thirdPortionD}/1`,
      options:third.options, results:third.results, answer:third.answer, jars:thirdAnswer,
      speech:`Descubra quantas porções de 1/${thirdPortionD} cabem nessa quantidade.`, explanation:`${thirdN}/${thirdD} equivale a ${thirdAnswer}/${thirdPortionD}; portanto, cabem ${thirdAnswer} porções de 1/${thirdPortionD}.`},
    {...base[3], question:`Um saco tem ${fourthN}/${fourthD} da medida de nozes. Cada porção usa ${fourthPortionN}/${fourthPortionD}. Quantas porções cabem?`,
      operation:`${fourthN}/${fourthD} ÷ ${fourthPortionN}/${fourthPortionD}`, dividend:`${fourthN}/${fourthD}`, divisor:`${fourthPortionN}/${fourthPortionD}`,
      inverse:`${fourthPortionD}/${fourthPortionN}`, options:fourth.options.map(value=>`${value} porções`), results:fourth.results, answer:fourth.answer, jars:fourthAnswer, partial:true,
      speech:'O resultado pode ter porções inteiras e uma parte de outra porção.', explanation:`${fourthN}/${fourthD} ÷ ${fourthPortionN}/${fourthPortionD} = ${fourthCorrect} porções.`},
    {...base[4], question:`Divida igualmente ${cakeN}/${cakeD} de um bolo entre ${friends} amigos. Que fração cada um recebe?`,
      operation:`${cakeN}/${cakeD} ÷ ${friends}`, dividend:`${cakeN}/${cakeD}`, divisor:String(friends), inverse:`1/${friends}`,
      options:fifth.options, results:fifth.results, answer:fifth.answer, friends, food:'▰', unit:'para cada amigo',
      speech:`Divida ${cakeN}/${cakeD} do bolo igualmente entre ${friends} amigos.`, explanation:`${cakeN}/${cakeD} ÷ ${friends} = ${share}. Cada amigo recebe ${share} do bolo.`}
  ];
}

const state = {
  phase: 0, score: 0, lives: 3, attempts: 0, correct: 0, flipped: false,
  busy: false
};

const el = id => document.getElementById(id);
let modalAction = null;
let audioContext = null;

function playTone(kind) {
  if (window.__kidsSoundOn === false) return;
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const now = audioContext.currentTime;
    oscillator.type = kind === 'success' ? 'triangle' : kind === 'error' ? 'sawtooth' : 'sine';
    oscillator.frequency.setValueAtTime(kind === 'success' ? 520 : kind === 'error' ? 150 : 300, now);
    if (kind === 'success') oscillator.frequency.exponentialRampToValueAtTime(780, now + 0.16);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    oscillator.connect(gain); gain.connect(audioContext.destination);
    oscillator.start(now); oscillator.stop(now + 0.23);
  } catch (_) { /* O jogo continua normalmente quando áudio não está disponível. */ }
}

function prepareCharacterArt() { document.querySelectorAll('.martim-img').forEach(image => image.classList.add('ready')); }

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(screen => screen.classList.toggle('active', screen.id === id));
}

function startGame() {
  GameSession.cancel(); hideModal();
  phases = buildRunPhases();
  Object.assign(state, {
    phase: 0, score: 0, lives: 3, attempts: 0, correct: 0, flipped: false,
    busy: false
  });
  renderScore(); showScreen('play'); loadPhase(0);
}

function goHome() {
  GameSession.cancel();
  state.busy = false; hideModal(); showScreen('intro');
}

function loadPhase(index) {
  state.phase = index; state.lives = 3; state.flipped = false; state.busy = false;
  const phase = phases[index];
  el('phase-count').textContent = `GALERIA ${index + 1} DE ${phases.length}`;
  el('phase-title').textContent = phase.title;
  el('challenge-title').textContent = phase.challenge;
  el('challenge-question').textContent = phase.question;
  el('operation').textContent = phase.operation;
  el('martim-line').textContent = phase.speech;
  el('dividend').textContent = phase.dividend;
  el('divisor').textContent = phase.divisor;
  el('divisor-label').textContent = 'PORÇÃO';
  el('operator').textContent = '÷';
  el('divisor-card').className = 'math-card divisor-card';
  el('portion-machine').className = 'portion-machine';
  el('result-port').className = 'result-port';
  el('machine-result').textContent = '?';
  el('selection-text').textContent = 'Primeiro, toque no botão “Virar a fração”.';
  renderLives();
  el('lesson-text').textContent = `Dica: troque ÷ por × e vire ${phase.divisor} para ${phase.inverse}.`;
  el('flip-btn').disabled = false;
  el('flip-btn').className = 'flip-btn';
  el('flip-btn').querySelector('b').textContent = 'VIRAR A FRAÇÃO';
  el('burrow').className = 'burrow';
  renderChoices(); renderPreview();
}

function flipDivisor() {
  if (state.busy || state.flipped) return;
  const phase = phases[state.phase];
  state.flipped = true;
  playTone('select');
  el('operator').textContent = '×';
  el('divisor').textContent = phase.inverse;
  el('divisor-label').textContent = 'INVERSO';
  el('divisor-card').classList.add('flipped');
  el('portion-machine').classList.add('awake');
  el('flip-btn').classList.add('done');
  el('flip-btn').querySelector('b').textContent = 'FRAÇÃO VIRADA!';
  el('flip-btn').disabled = true;
  el('selection-text').textContent = 'Muito bem! Agora toque em uma das respostas.';
  renderChoices();
  renderPreview();
}

function renderChoices() {
  const phase = phases[state.phase];
  const container = el('answer-options');
  container.replaceChildren();

  phase.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'crate';
    button.disabled = !state.flipped || state.busy;
    button.setAttribute('aria-label', `Escolher ${option}`);
    button.addEventListener('click', () => checkAnswer(index));

    const number = document.createElement('span');
    number.textContent = String(index + 1);
    const label = document.createElement('b');
    label.textContent = option;
    button.append(number, label);
    container.appendChild(button);
  });
}

function renderPreview(optionIndex = null) {
  const phase = phases[state.phase];
  const preview = el('jar-preview');
  preview.innerHTML = '';
  const displayCount = optionIndex === null ? 0 : previewCount(phase.options[optionIndex]);

  if (!displayCount) {
    preview.innerHTML = state.flipped
      ? '<p>Escolha uma resposta<br>para ver a prévia</p>'
      : '<p>Vire a fração<br>para começar</p>';
    return;
  }

  if (state.phase === 4) {
    const fraction = phase.results[optionIndex];
    const [n, d] = fraction.split('/').map(Number);
    for (let i = 0; i < phase.friends; i++) {
      const plate = document.createElement('span');
      plate.className = 'cake-plate';
      plate.style.setProperty('--portion', `${360*n/d}deg`);
      plate.setAttribute('role', 'img');
      plate.setAttribute('aria-label', `Amigo ${i+1}: ${fraction} do bolo`);
      preview.appendChild(plate);
    }
    const caption = document.createElement('small');
    caption.className = 'portion-caption';
    caption.textContent = `Cada amigo: ${fraction} do bolo`;
    preview.appendChild(caption);
    return;
  }

  for (let index = 0; index < Math.ceil(displayCount); index++) {
    const jar = document.createElement('span');
    jar.className = `food-jar${index === Math.floor(displayCount) && displayCount % 1 ? ' half' : ''}`;
    const food = document.createElement('i');
    if (['carrot', 'mushroom'].includes(phase.food)) food.appendChild(GameStickers.create(phase.food, 'food-sticker'));
    else food.textContent = phase.food;
    jar.appendChild(food);
    preview.appendChild(jar);
  }
}

function previewCount(label) {
  if (label.startsWith('1/')) return 3;
  const mixed = label.match(/(\d+)\s+1\/2/);
  if (mixed) return Number(mixed[1]) + 0.5;
  const number = Number.parseInt(label, 10);
  return Number.isFinite(number) ? Math.min(number, 6) : 0;
}

function checkAnswer(selectedIndex) {
  if (state.busy || !state.flipped || selectedIndex === undefined) return;
  state.attempts += 1;
  const phase = phases[state.phase];
  const answerButtons = [...el('answer-options').children];
  const selectedButton = answerButtons[selectedIndex];
  selectedButton?.classList.remove('wrong', 'correct');
  el('result-port').classList.remove('wrong', 'correct');
  el('machine-result').textContent = phase.results[selectedIndex];
  el('result-port').classList.add('filled');
  renderPreview(selectedIndex);

  if (selectedIndex === phase.answer) {
    state.busy = true;
    state.correct += 1;
    const points = GameScore.pointsPerAnswer;
    state.score = GameScore.add(state.score);
    answerButtons.forEach(button => { button.disabled = true; });
    selectedButton?.classList.add('correct');
    el('result-port').classList.add('correct');
    el('portion-machine').classList.add('running');
    el('martim-line').textContent = 'Isso! Você encontrou a resposta certa. Os alimentos estão guardados!';
    playTone('success');
    renderScore();
    GameSession.after(() => openModal(
      'success', 'PROVISÕES ORGANIZADAS', state.phase === phases.length - 1 ? 'O lanche está pronto!' : 'Divisão perfeita!',
      `${phase.explanation} Você ganhou ${points} pontos.`,
      state.phase === phases.length - 1 ? 'VER A DESPENSA' : 'PRÓXIMA GALERIA',
      state.phase === phases.length - 1 ? finishGame : nextPhase
    ), 650);
  } else {
    state.lives = Math.max(0, state.lives - 1);
    selectedButton?.classList.add('wrong');
    if (selectedButton) selectedButton.disabled = true;
    renderLives();
    el('result-port').classList.add('wrong');
    el('martim-line').textContent = 'Quase! Tudo bem tentar de novo. Olhe a dica e escolha outra resposta.';
    el('selection-text').textContent = 'Essa não é a resposta. Você pode tentar outra opção, sem perder pontos.';
    playTone('select');
  }
}

function nextPhase() { loadPhase(state.phase + 1); }

function renderLives() { GameHearts.render(el('hearts'), state.lives); }
function renderScore() { el('score').textContent = String(state.score); }

function openModal(type, label, title, message, button, action) {
  modalAction = action; state.busy = true;
  el('modal-card').className = type;
  el('modal-icon').textContent = type === 'success' ? '✓' : '!';
  el('modal-label').textContent = label;
  el('modal-title').textContent = title;
  el('modal-text').textContent = message;
  el('modal-btn').textContent = button;
  el('modal').classList.remove('hidden');
  el('modal-btn').focus();
}

function hideModal() { el('modal').classList.add('hidden'); modalAction = null; }

function continueModal() {
  const action = modalAction;
  hideModal();
  if (action) action();
}

function finishGame() {
  state.busy = false;
  const stars = GameScore.stars(state.correct, state.attempts);
  const accuracy = GameScore.accuracy(state.correct, state.attempts);
  el('completed-challenges').textContent = `${phases.length} de ${phases.length}`;
  el('accuracy').textContent = `${accuracy}%`;
  el('final-score').textContent = String(state.score);
  GameStars.render(el('stars'), stars);
  showScreen('result');
}

el('start-btn').addEventListener('click', startGame);
el('home-btn').addEventListener('click', goHome);
el('flip-btn').addEventListener('click', flipDivisor);
el('modal-btn').addEventListener('click', continueModal);
el('restart-btn').addEventListener('click', startGame);
el('continue-btn').addEventListener('click', () => location.href = '../index.html');

prepareCharacterArt();

window.getGameHint = () => `Dica: troque ÷ por × e vire ${phases[state.phase].divisor} para ${phases[state.phase].inverse}.`;
