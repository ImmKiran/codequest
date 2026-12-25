/* === HELPER: Pull all questions from questions.js === */
function getAllQuestionsFromBank() {
    if (typeof QUESTION_BANK === 'undefined') return [];

    return Object.entries(QUESTION_BANK).flatMap(([topic, list]) =>
        list.map(item => ({
            topic: (item.lang || topic).toUpperCase(),
            q: item.code ? `${item.prompt}\n\n${item.code}` : item.prompt,
            opts: item.options || [],
            ans: item.answer,
            exp: item.exp || ''
        }))
    );
}

/* === HELPER: Daily Seeded Random Picker === */
function getDailyRandom(list, count) {
    const daySeed = Math.floor(Date.now() / 86400000);
    const copy = [...list];
    let seed = daySeed;

    for (let i = copy.length - 1; i > 0; i--) {
        seed = (seed * 9301 + 49297) % 233280;
        const j = Math.floor((seed / 233280) * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, Math.min(count, copy.length));
}

/* === 1. DAILY CHALLENGE (1 per day, locked after answering) === */
function openDailyScreen() {
    showScreen('screen-daily');
    const today = new Date().toISOString().slice(0, 10);
    const bank = getAllQuestionsFromBank();
    if (!bank.length) return;

    const item = getDailyRandom(bank, 1)[0];
    const streak = Number(localStorage.getItem('cq_daily_streak') || 0);

    document.getElementById('daily-date').textContent = today;
    document.getElementById('daily-streak-text').textContent = `Streak: ${streak}`;
    document.getElementById('daily-streak-badge').textContent = `${streak} Streak`;
    document.getElementById('daily-question').textContent = item.q;
    document.getElementById('daily-question').classList.add('whitespace-pre-wrap');

    const savedDate = localStorage.getItem('cq_daily_answered_date');
    const savedChoice = localStorage.getItem('cq_daily_choice');

    if (savedDate === today && savedChoice !== null) {
        showDailyResult(item, Number(savedChoice));
    } else {
        document.getElementById('daily-feedback').classList.add('hidden');
        document.getElementById('daily-options').innerHTML = item.opts.map((opt, i) => `
            <button type="button" onclick="answerDaily(${i})"
                class="text-left px-4 py-3 rounded-xl text-sm font-semibold bg-slate-800/80 hover:bg-slate-700 text-slate-100 border border-slate-700 transition">
                ${opt}
            </button>
        `).join('');
    }
}

function answerDaily(choice) {
    const today = new Date().toISOString().slice(0, 10);
    const item = getDailyRandom(getAllQuestionsFromBank(), 1)[0];

    localStorage.setItem('cq_daily_answered_date', today);
    localStorage.setItem('cq_daily_choice', choice);

    const lastDay = localStorage.getItem('cq_daily_last');
    let streak = Number(localStorage.getItem('cq_daily_streak') || 0);

    if (choice === item.ans && lastDay !== today) {
        streak += 1;
        localStorage.setItem('cq_daily_streak', streak);
        localStorage.setItem('cq_daily_last', today);
    }

    document.getElementById('daily-streak-text').textContent = `Streak: ${streak}`;
    document.getElementById('daily-streak-badge').textContent = `${streak} Streak`;
    showDailyResult(item, choice);
}

function showDailyResult(item, choice) {
    const optsEl = document.getElementById('daily-options');
    const fbEl = document.getElementById('daily-feedback');
    const isCorrect = choice === item.ans;

    optsEl.innerHTML = `
        <div class="px-4 py-3 rounded-xl text-sm font-semibold border ${
            isCorrect
                ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/50'
                : 'bg-rose-500/20 text-rose-200 border-rose-400/50'
        }">
            Your answer: ${item.opts[choice]}
        </div>
    `;

    fbEl.className = `rounded-xl p-3 text-xs leading-relaxed border ${
        isCorrect
            ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40'
            : 'bg-rose-500/20 text-rose-200 border-rose-400/40'
    }`;
    fbEl.innerHTML = `
        <div class="font-bold mb-1">${isCorrect ? '✅ Correct!' : '❌ Not quite.'} ${item.exp}</div>
        <div class="text-amber-300 font-semibold mt-2">Come back tomorrow for a new question!</div>
    `;
    fbEl.classList.remove('hidden');
}

/* === 2. INTERVIEW & VIVA Q&A (10 random per day, search searches all) === */
function openInterviewScreen() {
    showScreen('screen-interview');
    renderInterview();
}

function renderInterview() {
    const bank = getAllQuestionsFromBank();
    const query = (document.getElementById('interview-search').value || '').toLowerCase();

    const list = query
        ? bank.filter(item =>
            item.q.toLowerCase().includes(query) ||
            item.topic.toLowerCase().includes(query) ||
            item.exp.toLowerCase().includes(query)
          )
        : getDailyRandom(bank, 10);

    document.getElementById('interview-list').innerHTML = list.map((item, idx) => `
        <div class="glass rounded-2xl p-4 border border-slate-700/60">
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">${item.topic}</span>
            <h4 class="font-bold text-white text-sm mt-2 whitespace-pre-wrap">${item.q}</h4>
            <button type="button" onclick="document.getElementById('iv-ans-${idx}').classList.toggle('hidden')"
                class="mt-2 text-xs font-semibold text-cyan-300 hover:text-cyan-200">Show / Hide Answer</button>
            <p id="iv-ans-${idx}" class="hidden mt-2 text-xs text-slate-300 leading-relaxed pt-2 border-t border-slate-700/60">
                <strong class="text-emerald-300">${item.opts[item.ans] || ''}</strong>${item.exp ? ' — ' + item.exp : ''}
            </p>
        </div>
    `).join('');
}

/* === 3. FLASHCARDS (uses all questions from questions.js) === */
let fcIndex = 0;
let fcFlipped = false;

function openFlashcardsScreen() {
    showScreen('screen-flashcards');
    renderFlashcard();
}

function shuffleFlashcard() {
    const bank = getAllQuestionsFromBank();
    if (!bank.length) return;
    fcIndex = Math.floor(Math.random() * bank.length);
    fcFlipped = false;
    renderFlashcard();
}

function renderFlashcard() {
    const bank = getAllQuestionsFromBank();
    if (!bank.length) return;
    const card = bank[fcIndex % bank.length];

    document.getElementById('flashcard-counter').textContent = card.topic;
    document.getElementById('flashcard-side-label').textContent = fcFlipped
        ? "ANSWER • TAP TO FLIP BACK"
        : "QUESTION • TAP TO FLIP";

    const textEl = document.getElementById('flashcard-text');
    textEl.classList.remove('whitespace-pre-wrap');

    if (fcFlipped) {
        textEl.innerHTML = `
            <div class="text-emerald-300 text-lg font-extrabold mb-3">${card.opts[card.ans] || ''}</div>
            ${card.exp ? `<div class="text-xs sm:text-sm text-slate-300 font-normal leading-relaxed max-w-md mx-auto">${card.exp}</div>` : ''}
        `;
    } else {
        const parts = card.q.split('\n\n');
        const prompt = parts[0];
        const code = parts.slice(1).join('\n\n');
        textEl.innerHTML = `
            <div class="text-white text-base sm:text-lg font-bold">${prompt}</div>
            ${code ? `<pre class="mt-4 text-left text-xs sm:text-sm bg-slate-950/70 border border-slate-700/70 text-cyan-200 rounded-xl p-3 overflow-x-auto max-w-sm mx-auto font-mono"><code>${code}</code></pre>` : ''}
        `;
    }
}

function flipFlashcard() {
    fcFlipped = !fcFlipped;
    renderFlashcard();
}

function changeFlashcard(step) {
    const bank = getAllQuestionsFromBank();
    if (!bank.length) return;
    fcIndex = (fcIndex + step + bank.length) % bank.length;
    fcFlipped = false;
    renderFlashcard();
}