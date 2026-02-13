document.addEventListener('DOMContentLoaded', () => {

    // ═══════════════════════════════════════════
    //  FLOATING HEARTS
    // ═══════════════════════════════════════════
    const hContainer = document.getElementById('floatingHearts');
    const emojis = ['💕', '💖', '💗', '✨', '❤️', '💜', '🩷', '🤍'];
    for (let i = 0; i < 25; i++) {
        const s = document.createElement('span');
        s.classList.add('heart-particle');
        s.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        s.style.left = Math.random() * 100 + '%';
        s.style.setProperty('--dur', (8 + Math.random() * 14) + 's');
        s.style.setProperty('--delay', (Math.random() * 12) + 's');
        s.style.setProperty('--size', (0.6 + Math.random() * 1) + 'rem');
        hContainer.appendChild(s);
    }

    // ═══════════════════════════════════════════
    //  NAVIGATION
    // ═══════════════════════════════════════════
    const pages = {
        login: document.getElementById('login-section'),
        dashboard: document.getElementById('dashboard-section'),
        contract: document.getElementById('contract-section'),
        reasons: document.getElementById('reasons-section'),
        proposal: document.getElementById('proposal-section'),
        celebration: document.getElementById('celebration-section')
    };

    function goTo(from, to) {
        const f = pages[from], t = pages[to];
        f.style.opacity = '0';
        f.style.transform = 'scale(.96)';
        setTimeout(() => {
            f.classList.remove('active-page');
            f.classList.add('hidden-page');
            f.style.opacity = '';
            f.style.transform = '';
            t.classList.remove('hidden-page');
            void t.offsetWidth;
            t.classList.add('active-page');
        }, 400);
    }

    // ═══════════════════════════════════════════
    //  LOGIN SCAN
    // ═══════════════════════════════════════════
    const scanBtn = document.getElementById('scan-btn');
    const scanTxt = document.getElementById('scan-status');
    const msgs = [
        { t: '🔍 Analyzing aura...', d: 0 },
        { t: '🍔 Detecting Vada Pav crumbs...', d: 1200 },
        { t: '☕ Measuring Filter Coffee levels...', d: 2400 },
        { t: '🛍️ Shopping addiction: EXTREME', d: 3600 },
        { t: '😍 Siddharth Malhotra obsession: OFF CHARTS', d: 4800 },
        { t: '✅ ACCESS GRANTED: Welcome, Dr. Cutie!', d: 6000 },
    ];

    scanBtn.addEventListener('click', () => {
        scanBtn.disabled = true;
        scanBtn.style.opacity = '.6';
        msgs.forEach(m => {
            setTimeout(() => {
                scanTxt.style.opacity = '0';
                setTimeout(() => { scanTxt.textContent = m.t; scanTxt.style.opacity = '1'; }, 200);
            }, m.d);
        });
        setTimeout(() => {
            scanBtn.innerHTML = '<span>✅ Verified!</span>';
            scanBtn.style.opacity = '1';
            scanBtn.style.background = 'linear-gradient(135deg,#2dd4bf,#10b981)';
        }, 6000);
        setTimeout(() => goTo('login', 'dashboard'), 7200);
    });

    // ═══════════════════════════════════════════
    //  DASHBOARD → CONTRACT
    // ═══════════════════════════════════════════
    document.getElementById('to-contract-btn').addEventListener('click', () => goTo('dashboard', 'contract'));

    // ═══════════════════════════════════════════
    //  DIGITAL SIGNATURE CANVAS
    // ═══════════════════════════════════════════
    const sigCanvas = document.getElementById('sigCanvas');
    const sigCtx = sigCanvas.getContext('2d');
    let isDrawing = false;

    // Scale canvas for sharp rendering
    function resizeSigCanvas() {
        const rect = sigCanvas.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        sigCanvas.width = rect.width * dpr;
        sigCanvas.height = rect.height * dpr;
        sigCtx.scale(dpr, dpr);
        sigCtx.strokeStyle = '#c77dff';
        sigCtx.lineWidth = 2.5;
        sigCtx.lineCap = 'round';
        sigCtx.lineJoin = 'round';
    }
    // Initial resize on first interaction
    let sigInitialized = false;
    function initSigCanvas() {
        if (sigInitialized) return;
        sigInitialized = true;
        resizeSigCanvas();
    }

    function getPos(e) {
        const rect = sigCanvas.getBoundingClientRect();
        const touch = e.touches ? e.touches[0] : e;
        return {
            x: touch.clientX - rect.left,
            y: touch.clientY - rect.top
        };
    }

    sigCanvas.addEventListener('mousedown', (e) => {
        initSigCanvas();
        isDrawing = true;
        const p = getPos(e);
        sigCtx.beginPath();
        sigCtx.moveTo(p.x, p.y);
    });
    sigCanvas.addEventListener('mousemove', (e) => {
        if (!isDrawing) return;
        const p = getPos(e);
        sigCtx.lineTo(p.x, p.y);
        sigCtx.stroke();
    });
    sigCanvas.addEventListener('mouseup', () => { isDrawing = false; });
    sigCanvas.addEventListener('mouseleave', () => { isDrawing = false; });

    // Touch support
    sigCanvas.addEventListener('touchstart', (e) => {
        e.preventDefault();
        initSigCanvas();
        isDrawing = true;
        const p = getPos(e);
        sigCtx.beginPath();
        sigCtx.moveTo(p.x, p.y);
    });
    sigCanvas.addEventListener('touchmove', (e) => {
        e.preventDefault();
        if (!isDrawing) return;
        const p = getPos(e);
        sigCtx.lineTo(p.x, p.y);
        sigCtx.stroke();
    });
    sigCanvas.addEventListener('touchend', () => { isDrawing = false; });

    document.getElementById('sig-clear').addEventListener('click', () => {
        sigCtx.clearRect(0, 0, sigCanvas.width, sigCanvas.height);
    });

    // ═══════════════════════════════════════════
    //  CONTRACT → REASONS (with envelope)
    // ═══════════════════════════════════════════
    document.getElementById('to-proposal-btn').addEventListener('click', () => {
        // Capture signature data
        window._signatureData = sigCanvas.toDataURL('image/png');
        goTo('contract', 'reasons');
        // Start envelope animation after transition
        setTimeout(playEnvelopeAnimation, 600);
    });

    // ═══════════════════════════════════════════
    //  ENVELOPE ANIMATION
    // ═══════════════════════════════════════════
    function playEnvelopeAnimation() {
        const env = document.getElementById('envelope');
        const envContainer = document.getElementById('envelopeContainer');
        const reasonsContent = document.getElementById('reasonsContent');

        // Open the envelope flap after a brief pause
        setTimeout(() => {
            env.classList.add('open');
        }, 1000);

        // After flap opens, fade out envelope and show reasons
        setTimeout(() => {
            envContainer.style.transition = 'opacity .8s ease, transform .8s ease';
            envContainer.style.opacity = '0';
            envContainer.style.transform = 'translateY(-30px) scale(.9)';
        }, 2500);

        setTimeout(() => {
            envContainer.style.display = 'none';
            reasonsContent.style.display = 'flex';
            // Start typewriter
            setTimeout(startTypewriter, 500);
        }, 3300);
    }

    // ═══════════════════════════════════════════
    //  REASONS TYPEWRITER ENGINE
    // ═══════════════════════════════════════════
    const reasons = [
        {
            emoji: '🕐',
            text: 'Because you showed up 20 minutes early on our first date... just to beat my 15 minutes. Baal, you\'ve been one-upping me since Day 1.'
        },
        {
            emoji: '🌍',
            text: 'Because 5,500 km between Germany and India hasn\'t stopped you from being the closest person to my heart.'
        },
        {
            emoji: '🌙',
            text: 'Because you stay up past midnight, fighting sleep and time zones, just to hear about my day — and somehow make the distance feel like nothing.'
        },
        {
            emoji: '🏕️',
            text: 'Because that night at Pawna Lake, alone with zero bookings, you were scared... but held my hand anyway. (I was scared too. Don\'t tell anyone.)'
        },
        {
            emoji: '🧠',
            text: 'Because you handle tough situations with a calm I can only dream of — and then gently psychoanalyze me when I panic.'
        },
        {
            emoji: '🍔',
            text: 'Because the way your eyes light up over Vada Pav should genuinely be studied as a scientific phenomenon.'
        },
        {
            emoji: '😍',
            text: 'Because even Siddharth Malhotra would look at us and say — okay, fair, they\'re the real deal.'
        },
        {
            emoji: '📊',
            text: 'Because you\'re the only person who tolerates my pivot tables AND my Man Utd rants. That\'s not just love, Baal. That\'s superhuman patience.'
        },
        {
            emoji: '💕',
            text: 'Because 2.5 years and 4 time zones later, I still get butterflies every single time my phone lights up with your name.'
        },
        {
            emoji: '💜',
            text: 'Because you\'re my Baal, my best friend, my calm in every storm — and the reason I believe in forever.'
        }
    ];

    const reasonsList = document.getElementById('reasonsList');
    const reasonsFinal = document.getElementById('reasonsFinal');
    const continueBtn = document.getElementById('to-proposal-from-reasons');

    function startTypewriter() {
        typeReason(0);
    }

    function typeReason(index) {
        if (index >= reasons.length) {
            setTimeout(() => {
                reasonsFinal.textContent = '...and a million more reasons I\'ll spend the rest of my life discovering. 💕';
                reasonsFinal.classList.add('visible');
            }, 500);
            setTimeout(() => {
                continueBtn.style.display = 'block';
                continueBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 1500);
            return;
        }

        // Mark previous reasons as done
        const prev = reasonsList.querySelectorAll('.reason-line:not(.done)');
        prev.forEach(l => l.classList.add('done'));

        const reason = reasons[index];
        const lineEl = document.createElement('div');
        lineEl.className = 'reason-line';
        lineEl.innerHTML = `
            <span class="reason-emoji">${reason.emoji}</span>
            <span class="reason-text typing"></span>
        `;
        reasonsList.appendChild(lineEl);
        lineEl.scrollIntoView({ behavior: 'smooth', block: 'center' });

        const textEl = lineEl.querySelector('.reason-text');
        const fullText = reason.text;
        let charIndex = 0;

        const typeInterval = setInterval(() => {
            charIndex++;
            textEl.textContent = fullText.slice(0, charIndex);
            if (charIndex >= fullText.length) {
                clearInterval(typeInterval);
                textEl.classList.remove('typing');
                setTimeout(() => typeReason(index + 1), 1000);
            }
        }, 28);
    }

    // ═══════════════════════════════════════════
    //  REASONS → PROPOSAL
    // ═══════════════════════════════════════════
    const noBtn = document.getElementById('no-btn');
    continueBtn.addEventListener('click', () => {
        goTo('reasons', 'proposal');
        setTimeout(() => {
            noBtn.style.display = 'block';
            noBtn.style.left = Math.floor(window.innerWidth * 0.65) + 'px';
            noBtn.style.top = Math.floor(window.innerHeight * 0.55) + 'px';
        }, 500);
    });

    // ═══════════════════════════════════════════
    //  RUNAWAY "NO" BUTTON
    // ═══════════════════════════════════════════
    const noTooltip = document.getElementById('noTooltip');
    const funnyMsgs = [
        "Nice try! 😏",
        "Error 404: Option not found 🚫",
        "Siddharth would say YES! 💁‍♂️",
        "Don't break my heart! 💔",
        "The data says you must click YES 📊",
        "Even Man Utd agrees! ⚽",
        "Vada Pav privileges will be revoked! 🍔❌",
        "Your psychologist degree can't help you here! 🧠",
        "Baal, seriously?! 🥺",
        "5,500 km and you'd still say no?! 😤",
        "Pawna Lake memories demand a YES! 🏕️",
        "I showed up 15 min early for THIS?! 🕐"
    ];
    let mi = 0;

    function runAway(e) {
        e.preventDefault();
        e.stopPropagation();
        const bw = noBtn.offsetWidth;
        const bh = noBtn.offsetHeight;
        const pad = 10;
        const maxX = window.innerWidth - bw - pad;
        const maxY = window.innerHeight - bh - pad;
        let nx = Math.min(maxX, Math.max(pad, Math.floor(Math.random() * maxX)));
        let ny = Math.min(maxY, Math.max(pad, Math.floor(Math.random() * maxY)));

        // On mobile, avoid the center area where YES button is
        if (window.innerWidth <= 768) {
            const centerY = window.innerHeight * 0.5;
            const safeGap = 80; // pixels to avoid around center
            // If random Y falls near the center, push it to top or bottom
            if (ny > centerY - safeGap && ny < centerY + safeGap) {
                ny = Math.random() > 0.5 ? pad : maxY;
            }
        }

        noBtn.style.left = nx + 'px';
        noBtn.style.top = ny + 'px';
        noTooltip.textContent = funnyMsgs[mi % funnyMsgs.length];
        mi++;
        const sc = parseFloat(noBtn.dataset.sc || '1');
        const ns = Math.max(0.6, sc - 0.05);
        noBtn.dataset.sc = ns;
        noBtn.style.transform = `scale(${ns})`;
    }

    noBtn.addEventListener('mouseover', runAway);
    noBtn.addEventListener('touchstart', runAway);
    noBtn.addEventListener('click', (e) => { e.preventDefault(); runAway(e); });

    // ═══════════════════════════════════════════
    //  YES → CELEBRATION
    // ═══════════════════════════════════════════
    document.getElementById('yes-btn').addEventListener('click', () => {
        noBtn.style.display = 'none';
        noTooltip.textContent = '';
        launchConfetti();

        // Calculate days counter
        const start = new Date(2023, 5, 6); // June 6, 2023 (month is 0-indexed)
        const now = new Date();
        const diffMs = now - start;
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
        document.getElementById('dayCount').textContent = diffDays.toLocaleString();

        // Show signature if drawn
        if (window._signatureData) {
            const sigDisplay = document.getElementById('sigDisplay');
            const sigImage = document.getElementById('sigImage');
            sigImage.src = window._signatureData;
            sigDisplay.style.display = 'block';
        }

        setTimeout(() => {
            goTo('proposal', 'celebration');
            setTimeout(launchConfetti, 500);
        }, 800);
    });

    function launchConfetti() {
        const dur = 4000, end = Date.now() + dur;
        const colors = ['#ff4d6d', '#c77dff', '#2dd4bf', '#fbbf24', '#ff6b81', '#818cf8'];
        (function frame() {
            confetti({ particleCount: 4, angle: 60, spread: 55, origin: { x: 0, y: .7 }, colors, zIndex: 9999 });
            confetti({ particleCount: 4, angle: 120, spread: 55, origin: { x: 1, y: .7 }, colors, zIndex: 9999 });
            if (Date.now() < end) requestAnimationFrame(frame);
        })();
        setTimeout(() => {
            confetti({ particleCount: 150, spread: 100, origin: { x: .5, y: .5 }, colors, zIndex: 9999 });
        }, 300);
    }
});
