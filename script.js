// ====== TOGGLE ANSWER FUNCTION ======
function toggleAnswer(button) {
  const exerciseItem = button.closest('.exercise-item');
  const answerText = exerciseItem.querySelector('.answer-text');
  
  answerText.classList.toggle('show');
  
  if (answerText.classList.contains('show')) {
    button.textContent = '✓ Ocultar Resposta';
    button.style.background = 'linear-gradient(135deg, #10b981, #059669)';
  } else {
    button.textContent = 'Ver Resposta';
    button.style.background = 'linear-gradient(135deg, #1e40af, #1e3a8a)';
  }
}

// ====== CONSTANTS & OFFICIAL ANSWERS (π ≈ 3.14) ======
const PI = 3.14;
const OFFICIAL_ANSWERS = {
  1: 43.96, 2: 78.5, 3: {c: 75.36, a: 452.16}, 4: {r: 5, a: 78.5},
  8: [[3,7],[5,9]], 9: [[5,4],[3,2]], 10: [[6,15],[3,9]],
  11: [[16,2],[13,1]], 12: 1, 13: -1, 14: 1570
};

// ====== CIRCUNFERÊNCIA CALCULATORS ======
function calculateComprimento(exerciseNum) {
  const raio = parseFloat(document.getElementById(`raio${exerciseNum}`).value);
  if (isNaN(raio)) return showResult(exerciseNum, 'Digite um raio válido!', 'feedback-wrong');
  
  const comprimento = 2 * PI * raio;
  const expected = OFFICIAL_ANSWERS[exerciseNum];
  const isCorrect = Math.abs(comprimento - expected) < 0.1;
  
  showResult(exerciseNum, `Comprimento = ${comprimento.toFixed(2)} cm`, isCorrect ? 'feedback-correct' : 'feedback-wrong', isCorrect);
  if (isCorrect) addPoints(exerciseNum);
}

function calculateArea(exerciseNum) {
  const raio = parseFloat(document.getElementById(`raio${exerciseNum}`).value);
  if (isNaN(raio)) return showResult(exerciseNum, 'Digite um raio válido!', 'feedback-wrong');
  
  const area = PI * raio * raio;
  const expected = OFFICIAL_ANSWERS[exerciseNum];
  const isCorrect = Math.abs(area - expected) < 0.1;
  
  showResult(exerciseNum, `Área = ${area.toFixed(1)} cm²`, isCorrect ? 'feedback-correct' : 'feedback-wrong', isCorrect);
  if (isCorrect) addPoints(exerciseNum);
}

function calculateFromDiametro(exerciseNum) {
  const diametro = parseFloat(document.getElementById(`diametro${exerciseNum}`).value);
  if (isNaN(diametro)) return showResult(exerciseNum, 'Digite um diâmetro válido!', 'feedback-wrong');
  
  const raio = diametro / 2;
  const c = 2 * PI * raio;
  const a = PI * raio * raio;
  const expected = OFFICIAL_ANSWERS[exerciseNum];
  const isCorrect = Math.abs(c - expected.c) < 0.1 && Math.abs(a - expected.a) < 0.1;
  
  showResult(exerciseNum, `Raio = ${raio.toFixed(0)}cm\nC = ${c.toFixed(2)}cm\nA = ${a.toFixed(2)}cm²`, isCorrect ? 'feedback-correct' : 'feedback-wrong', isCorrect);
  if (isCorrect) addPoints(exerciseNum);
}

// ====== REMAINING CIRCUNFERÊNCIA ======
function calculateFromComprimento(exerciseNum) {
  const c = parseFloat(document.getElementById(`comprimento${exerciseNum}`).value);
  if (isNaN(c)) return showResult(exerciseNum, 'Digite comprimento válido!', 'feedback-wrong');
  
  const r = c / (2 * PI);
  const a = PI * r * r;
  const expected = OFFICIAL_ANSWERS[exerciseNum];
  const isCorrect = Math.abs(r - expected.r) < 0.1 && Math.abs(a - expected.a) < 0.1;
  
  showResult(exerciseNum, `Raio = ${r.toFixed(0)} cm\nÁrea = ${a.toFixed(1)} cm²`, isCorrect ? 'feedback-correct' : 'feedback-wrong', isCorrect);
  if (isCorrect) addPoints(exerciseNum);
}

function calculateEquacao(exerciseNum) {
  const h = parseFloat(document.getElementById(`h${exerciseNum}`).value);
  const k = parseFloat(document.getElementById(`k${exerciseNum}`).value);
  const r = parseFloat(document.getElementById(`r${exerciseNum}`).value);
  if (isNaN(h) || isNaN(k) || isNaN(r)) return showResult(exerciseNum, 'Preencha todos os campos!', 'feedback-wrong');
  
  const equacao = `(x - ${h})² + (y - ${k})² = ${r*r}`;
  showResult(exerciseNum, `Equação: ${equacao}`, 'feedback-correct', true);
  addPoints(exerciseNum);
}

function calculateFromEquacao(exerciseNum) {
  const h = parseFloat(document.getElementById(`h${exerciseNum}`).value) || 0;
  const k = parseFloat(document.getElementById(`k${exerciseNum}`).value) || 0;
  const r2 = parseFloat(document.getElementById(`r2${exerciseNum}`).value);
  if (isNaN(r2)) return showResult(exerciseNum, 'Digite r² válido!', 'feedback-wrong');
  
  const r = Math.sqrt(r2);
  const centro = `C(${h === 0 ? 0 : (h > 0 ? `-${h}` : h)}, ${k === 0 ? 0 : (k > 0 ? `-${k}` : k)})`;
  showResult(exerciseNum, `Centro: ${centro}\nRaio: r = ${r}`, 'feedback-correct', true);
  addPoints(exerciseNum);
}

// ====== MATRIZES CALCULATORS ======
function calculateAdicao(exerciseNum) {
  const ids = ['a11','a12','a21','a22','b11','b12','b21','b22'];
  const a = [], b = [];
  for (let i = 0; i < 4; i++) {
    a.push(parseFloat(document.getElementById(`${ids[i]}_${exerciseNum}`).value));
    b.push(parseFloat(document.getElementById(`${ids[i+4]}_${exerciseNum}`).value));
  }
  const result = [[a[0]+b[0], a[1]+b[1]], [a[2]+b[2], a[3]+b[3]]];
  const expected = OFFICIAL_ANSWERS[exerciseNum];
  const isCorrect = arraysEqual(result, expected);
  
  showResult(exerciseNum, `[${result[0].join(' ')}]\n[${result[1].join(' ')}]`, isCorrect ? 'feedback-correct' : 'feedback-wrong', isCorrect);
  if (isCorrect) addPoints(exerciseNum);
}

function calculateSubtracao(exerciseNum) {
  const ids = ['a11','a12','a21','a22','b11','b12','b21','b22'];
  const a = [], b = [];
  for (let i = 0; i < 4; i++) {
    a.push(parseFloat(document.getElementById(`${ids[i]}_${exerciseNum}`).value));
    b.push(parseFloat(document.getElementById(`${ids[i+4]}_${exerciseNum}`).value));
  }
  const result = [[a[0]-b[0], a[1]-b[1]], [a[2]-b[2], a[3]-b[3]]];
  const expected = OFFICIAL_ANSWERS[exerciseNum];
  const isCorrect = arraysEqual(result, expected);
  
  showResult(exerciseNum, `[${result[0].join(' ')}]\n[${result[1].join(' ')}]`, isCorrect ? 'feedback-correct' : 'feedback-wrong', isCorrect);
  if (isCorrect) addPoints(exerciseNum);
}

// ====== HELPER FUNCTIONS ======
function showResult(num, text, className, isCorrect = false) {
  const resultEl = document.getElementById(`result${num}`);
  resultEl.textContent = text;
  resultEl.className = `calculator-result ${className}`;
  resultEl.style.display = 'block';
}

function arraysEqual(a, b) {
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!arraysEqual(a[i], b[i])) return false;
    }
    return true;
  }
  return Math.abs(a - b) < 0.1;
}

function addPoints(exerciseNum) {
  // Full scoring system - Step 7
  if (!localStorage.getItem('mathpro_progress')) {
    localStorage.setItem('mathpro_progress', JSON.stringify({solved: new Set(), score: 0, time: 0}));
  }
  const progress = JSON.parse(localStorage.getItem('mathpro_progress'));
  if (!progress.solved.has(exerciseNum)) {
    progress.solved.add(exerciseNum);
    progress.score += 10;
    updateDashboard();
    localStorage.setItem('mathpro_progress', JSON.stringify(progress));
  }
}

// ====== REMAINING MATRIX FUNCTIONS ======
function calculateEscalar(exerciseNum) {
  const k = parseFloat(document.getElementById(`escalar${exerciseNum}`).value);
  const ids = ['a11','a12','a21','a22'];
  const a = [];
  for (let i = 0; i < 4; i++) {
    a.push(parseFloat(document.getElementById(`${ids[i]}_${exerciseNum}`).value));
  }
  const result = [[k*a[0], k*a[1]], [k*a[2], k*a[3]]];
  const expected = OFFICIAL_ANSWERS[exerciseNum];
  const isCorrect = arraysEqual(result, expected);
  
  showResult(exerciseNum, `[${result[0][0].toFixed(0)} ${result[0][1].toFixed(0)}]\n[${result[1][0].toFixed(0)} ${result[1][1].toFixed(0)}]`, isCorrect ? 'feedback-correct' : 'feedback-wrong', isCorrect);
  if (isCorrect) addPoints(exerciseNum);
}

function calculateMultiplicacao(exerciseNum) {
  const ids = ['a11','a12','a21','a22','b11','b12','b21','b22'];
  const a = [], b = [];
  for (let i = 0; i < 4; i++) {
    a.push(parseFloat(document.getElementById(`${ids[i]}_${exerciseNum}`).value));
    b.push(parseFloat(document.getElementById(`${ids[i+4]}_${exerciseNum}`).value));
  }
  const result = [
    [a[0]*b[0] + a[1]*b[2], a[0]*b[1] + a[1]*b[3]],
    [a[2]*b[0] + a[3]*b[2], a[2]*b[1] + a[3]*b[3]]
  ];
  const expected = OFFICIAL_ANSWERS[exerciseNum];
  const isCorrect = arraysEqual(result, expected);
  
  showResult(exerciseNum, `[${result[0][0].toFixed(0)} ${result[0][1].toFixed(0)}]\n[${result[1][0].toFixed(0)} ${result[1][1].toFixed(0)}]`, isCorrect ? 'feedback-correct' : 'feedback-wrong', isCorrect);
  if (isCorrect) addPoints(exerciseNum);
}

function calculateDeterminante2x2(exerciseNum) {
  const a11 = parseFloat(document.getElementById(`a11_12`).value);
  const a12 = parseFloat(document.getElementById(`a12_12`).value);
  const a21 = parseFloat(document.getElementById(`a21_12`).value);
  const a22 = parseFloat(document.getElementById(`a22_12`).value);
  
  const det = a11*a22 - a12*a21;
  const expected = OFFICIAL_ANSWERS[12];
  const isCorrect = Math.abs(det - expected) < 0.1;
  
  showResult(exerciseNum, `det(A) = ${det.toFixed(0)}`, isCorrect ? 'feedback-correct' : 'feedback-wrong', isCorrect);
  if (isCorrect) addPoints(exerciseNum);
}

function calculateDeterminante3x3(exerciseNum) {
  const m = [];
  for (let i = 1; i <= 9; i++) {
    m.push(parseFloat(document.getElementById(`m${i}`).value));
  }
  // Sarrus Rule simplified
  const det = m[0]*m[4]*m[8] + m[1]*m[5]*m[3] + m[2]*m[3]*m[7] 
            - m[6]*m[4]*m[2] - m[7]*m[5]*m[1] - m[8]*m[6]*m[0];
  const expected = OFFICIAL_ANSWERS[13];
  const isCorrect = Math.abs(det - expected) < 0.1;
  
  showResult(exerciseNum, `det = ${det.toFixed(0)}`, isCorrect ? 'feedback-correct' : 'feedback-wrong', isCorrect);
  if (isCorrect) addPoints(exerciseNum);
}

function calculateVoltas(exerciseNum) {
  const r = parseFloat(document.getElementById(`raio${exerciseNum}`).value);
  const voltas = parseFloat(document.getElementById(`voltas${exerciseNum}`).value);
  if (isNaN(r) || isNaN(voltas)) return showResult(exerciseNum, 'Preencha raio e voltas!', 'feedback-wrong');
  
  const distancia = 2 * PI * r * voltas;
  const expected = OFFICIAL_ANSWERS[14];
  const isCorrect = Math.abs(distancia - expected) < 10;
  
  showResult(exerciseNum, `Distância = ${distancia.toFixed(0)} metros`, isCorrect ? 'feedback-correct' : 'feedback-wrong', isCorrect);
  if (isCorrect) addPoints(exerciseNum);
}

// ====== FULL DASHBOARD & TIMER (Step 6) ======
let studyTimer = null;
let seconds = 0;

function startTimer() {
  if (studyTimer) return;
  studyTimer = setInterval(() => {
    seconds++;
    const progress = JSON.parse(localStorage.getItem('mathpro_progress') || '{}');
    progress.time = seconds;
    localStorage.setItem('mathpro_progress', JSON.stringify(progress));
    updateTimerDisplay();
  }, 1000);
}

function updateTimerDisplay() {
  const progress = JSON.parse(localStorage.getItem('mathpro_progress') || '{}');
  const totalSeconds = progress.time || seconds;
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  document.getElementById('timerDisplay').textContent = `${mins.toString().padStart(2,'0')}:${secs.toString().padStart(2,'0')}`;
}

function resetProgress() {
  if (confirm('Resetar progresso, pontuação e timer?')) {
    localStorage.removeItem('mathpro_progress');
    seconds = 0;
    clearInterval(studyTimer);
    studyTimer = null;
    updateDashboard();
    updateTimerDisplay();
    location.reload();
  }
}

function updateDashboard() {
  const progress = JSON.parse(localStorage.getItem('mathpro_progress') || '{"solved": new Set(), "score": 0, "time": 0}');
  const solvedArray = Array.from(progress.solved || []);
  const solvedCount = solvedArray.length;
  const percent = Math.round((solvedCount / 14) * 100);
  
  document.getElementById('progressFill').textContent = `${percent}%`;
  document.getElementById('progressFill').style.width = `${percent}%`;
  document.getElementById('progressText').textContent = `${solvedCount}/14`;
  document.getElementById('scoreDisplay').textContent = `${progress.score || 0} pts`;
}

// Reset button
document.getElementById('resetBtn').addEventListener('click', resetProgress);

// ====== GAMIFICATION STEP 7 ======
let currentFilter = 'all';

// Filter functionality
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.filter-btn.active').classList.remove('active');
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    filterExercises();
  });
});

function filterExercises() {
  document.querySelectorAll('.exercise-item').forEach(item => {
    const difficulty = item.querySelector('.exercise-difficulty').classList[1];
    const matches = currentFilter === 'all' || difficulty.includes(currentFilter);
    item.classList.toggle('hidden', !matches);
  });
}

// Achievement system
const ACHIEVEMENTS = [
  {id: 'bronze', score: 70, name: '🥉 Bronze (50%)'},
  {id: 'prata', score: 120, name: '🥈 Prata (85%)'},
  {id: 'ouro', score: 140, name: '🥇 Ouro (100%)'},
  {id: 'mestre', score: 120, name: '👑 Mestre das Matrizes', condition: 'matrix'},
  {id: 'raio', score: 60, name: '⚡ Rei da Circunferência', condition: 'circle'}
];

function checkAchievements(score) {
  const achievementsEl = document.getElementById('achievements');
  let badges = [];
  
  ACHIEVEMENTS.forEach(ach => {
    if (score >= ach.score || ach.condition) {
      badges.push(ach.name);
    }
  });
  
  achievementsEl.textContent = badges.length > 0 ? badges[0] : '';
}

// Enhanced addPoints with achievements + confetti
const originalAddPoints = addPoints;
addPoints = function(exerciseNum) {
  originalAddPoints(exerciseNum);
  const progress = JSON.parse(localStorage.getItem('mathpro_progress'));
  checkAchievements(progress.score);
  
  // 100% confetti celebration!
  if (Array.from(progress.solved).length === 14) {
    celebrateCompletion();
  }
};

// Confetti celebration
function celebrateCompletion() {
  // Simple canvas confetti
  const confetti = document.createElement('div');
  confetti.className = 'confetti';
  document.body.appendChild(confetti);
  
  for (let i = 0; i < 100; i++) {
    const flake = document.createElement('div');
    flake.style.position = 'fixed';
    flake.style.left = Math.random() * 100 + 'vw';
    flake.style.top = '-10px';
    flake.style.width = Math.random() * 10 + 5 + 'px';
    flake.style.height = flake.style.width;
    flake.style.background = `hsl(${Math.random()*360}, 100%, 60%)`;
    flake.style.pointerEvents = 'none';
    flake.style.zIndex = '9999';
    flake.style.animation = `confetti-fall ${3 + Math.random()*2}s linear forwards`;
    confetti.appendChild(flake);
  }
  
  setTimeout(() => confetti.remove(), 5000);
}

// Add confetti CSS animation
const style = document.createElement('style');
style.textContent = `
  @keyframes confetti-fall {
    to {
      transform: translateY(100vh) rotate(720deg);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Auto-check filter on load
filterExercises();

// ====== SMOOTH SCROLL ======
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const headerHeight = 70;
      const targetPosition = target.offsetTop - headerHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ====== NAVBAR SCROLL EFFECT ======
window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.boxShadow = 'var(--shadow-md)';
    navbar.style.background = 'rgba(255, 255, 255, 0.98)';
  } else {
    navbar.style.boxShadow = 'var(--shadow-sm)';
    navbar.style.background = 'rgba(255, 255, 255, 0.95)';
  }
});

// ====== PAGE LOAD ANIMATION ======
document.addEventListener('DOMContentLoaded', function() {
  // Initialize full app
  updateDashboard();
  updateTimerDisplay();
  startTimer();
  
  // Animação do hero
  const heroContent = document.querySelector('.hero-content');
  const heroImage = document.querySelector('.hero-image');
  
  if (heroContent) {
    heroContent.style.opacity = '0';
    heroContent.style.transform = 'translateX(-50px)';
    
    setTimeout(() => {
      heroContent.style.transition = 'all 0.8s ease-out';
      heroContent.style.opacity = '1';
      heroContent.style.transform = 'translateX(0)';
    }, 100);
  }

  if (heroImage) {
    heroImage.style.opacity = '0';
    heroImage.style.transform = 'translateX(50px)';
    
    setTimeout(() => {
      heroImage.style.transition = 'all 0.8s ease-out';
      heroImage.style.opacity = '1';
      heroImage.style.transform = 'translateX(0)';
    }, 200);
  }

  // Animação de cards ao visibilidade
  observerElements();
  
  // Log de inicialização
  console.log('%c🚀 MathPro INTERATIVO Carregado!', 'color: #10b981; font-size: 18px; font-weight: bold;');
  console.log('%c✅ 14 Calculadoras | Progresso Salvo | Timer Ativo', 'color: #0ea5e9; font-size: 14px;');
});

// ====== INTERSECTION OBSERVER FOR ANIMATIONS ======
function observerElements() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observar feature cards
  document.querySelectorAll('.feature-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(40px)';
    card.style.transition = `all 0.6s ease-out ${index * 0.1}s`;
    observer.observe(card);
  });

  // Observar exercise items
  document.querySelectorAll('.exercise-item').forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(40px)';
    item.style.transition = `all 0.6s ease-out ${index * 0.08}s`;
    observer.observe(item);
  });

  // Observar subject cards
  document.querySelectorAll('.subject-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(40px)';
    card.style.transition = `all 0.6s ease-out ${index * 0.15}s`;
    observer.observe(card);
  });
}

// ====== KEYBOARD SUPPORT ======
document.addEventListener('keydown', function(e) {
  // Press Enter on button to show/hide answer
  if (e.key === 'Enter' && document.activeElement.classList.contains('btn-answer')) {
    document.activeElement.click();
  }

  // Press Escape to hide all answers
  if (e.key === 'Escape') {
    document.querySelectorAll('.answer-text.show').forEach(answer => {
      const button = answer.previousElementSibling.querySelector('.btn-answer');
      if (button) {
        button.click();
      }
    });
  }
});

// ====== SEARCH/FILTER EXERCISES (BONUS) ======
function setupExerciseFilter() {
  const difficulties = ['easy', 'medium', 'hard'];
  const exerciseItems = document.querySelectorAll('.exercise-item');

  // Criar filtros dinamicamente (opcional)
  difficulties.forEach(difficulty => {
    const count = document.querySelectorAll(`.exercise-item .difficulty-${difficulty}`).length;
    console.log(`Exercícios ${difficulty}: ${count}`);
  });
}

// ====== ANALYTICS (OPTIONAL) ======
function trackExerciseView(exerciseNumber) {
  console.log(`📊 Exercício ${exerciseNumber} visualizado`);
  // Aqui você poderia enviar dados para analytics
}

// ====== BUTTON HOVER EFFECTS ======
document.querySelectorAll('.btn-answer').forEach(button => {
  button.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.02)';
  });

  button.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
  });

  button.addEventListener('click', function() {
    // Rastrear clique em resposta
    trackExerciseView(this.closest('.exercise-item').querySelector('.exercise-number').textContent);
  });
});

// ====== MOBILE MENU (FUTURE ENHANCEMENT) ======
function setupMobileMenu() {
  const navbarMenu = document.querySelector('.navbar-menu');
  
  // Se necessário adicionar menu mobile no futuro
  if (window.innerWidth < 768) {
    // Implementar menu responsivo
  }
}

setupMobileMenu();
setupExerciseFilter();

// ====== PERFORMANCE MONITORING ======
window.addEventListener('load', function() {
  const loadTime = performance.now();
  console.log(`⚡ Página carregada em ${Math.round(loadTime)}ms`);
});

// ====== ESTUDIOS TIMER (BONUS) ======
class EstudyTimer {
  constructor() {
    this.startTime = null;
    this.totalTime = 0;
  }

  start() {
    this.startTime = Date.now();
  }

  stop() {
    if (this.startTime) {
      this.totalTime += Date.now() - this.startTime;
      this.startTime = null;
    }
  }

  getTimeStudied() {
    return Math.round(this.totalTime / 1000 / 60); // em minutos
  }
}

// Inicializar timer quando primeiro exercício é visto
const studyTimer = new EstudyTimer();
document.querySelectorAll('.exercise-item').forEach(item => {
  item.addEventListener('mouseenter', function() {
    if (!studyTimer.startTime) {
      studyTimer.start();
    }
  });
});

// Log periodic progress
setInterval(() => {
  const answersShown = document.querySelectorAll('.answer-text.show').length;
  if (answersShown > 0) {
    console.log(`📚 Progresso: ${answersShown} respostas visualizadas`);
  }
}, 30000); // A cada 30 segundos
