(() => {
    'use strict';

    const cfg = window.BIRTHDAY_CONFIG;
    if (!cfg) {
        return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const herName = cfg.herName || 'My Love';
    const yourName = cfg.yourName || 'Yours Forever';
    const targetTimestampMs = new Date(cfg.birthdayDate || '2027-01-02T00:00:00+07:00').getTime();

    function personalize(template) {
        return String(template || '').replace(/\{name\}/g, herName);
    }

    function setText(id, text) {
        const el = document.getElementById(id);
        if (el) {
            el.textContent = text;
        }
    }

    // Set document title & meta description
    if (cfg.site?.title) {
        document.title = cfg.site.title;
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && cfg.site?.description) {
        metaDesc.setAttribute('content', cfg.site.description);
    }

    /* ----------------------------------------------------------------------
       Helper: Canvas Sizing & Romantic Shapes
       ---------------------------------------------------------------------- */
    function resizeCanvas(canvas) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const width = window.innerWidth;
        const height = window.innerHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        const ctx = canvas.getContext('2d');
        if (ctx) {
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        return { width, height, ctx };
    }

    function drawHeart(ctx, x, y, size, color, alpha, rotation = 0) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = color;
        ctx.beginPath();
        const topCurve = size * 0.3;
        ctx.moveTo(0, topCurve);
        ctx.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, topCurve);
        ctx.bezierCurveTo(-size / 2, (size + topCurve) / 2, 0, (size + topCurve) / 1.15, 0, size);
        ctx.bezierCurveTo(0, (size + topCurve) / 1.15, size / 2, (size + topCurve) / 2, size / 2, topCurve);
        ctx.bezierCurveTo(size / 2, 0, 0, 0, 0, topCurve);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    function drawPetal(ctx, x, y, size, color, alpha, rotation = 0) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(0, -size);
        ctx.bezierCurveTo(size * 0.9, -size * 0.4, size * 0.85, size * 0.7, 0, size);
        ctx.bezierCurveTo(-size * 0.85, size * 0.7, -size * 0.9, -size * 0.4, 0, -size);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    function drawBlossom(ctx, x, y, radius, color, alpha, rotation = 0) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = color;
        for (let i = 0; i < 5; i++) {
            ctx.save();
            ctx.rotate((Math.PI * 2 * i) / 5);
            ctx.beginPath();
            ctx.ellipse(0, -radius * 0.65, radius * 0.36, radius * 0.56, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = '#FFF9FA';
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    /* ----------------------------------------------------------------------
       1. Ambient Floating Cherry Blossoms & Glowing Hearts
       ---------------------------------------------------------------------- */
    (function initAmbientCanvas() {
        const canvas = document.getElementById('petalCanvas');
        if (!canvas || prefersReducedMotion) {
            return;
        }

        let { width, height, ctx } = resizeCanvas(canvas);
        if (!ctx) {
            return;
        }

        const palette = ['#F8BBD0', '#F48FB1', '#FFDCE5', '#FFE5D9', '#E91E63'];
        const count = Math.min(32, Math.max(16, Math.floor(width / 44)));
        const particles = Array.from({ length: count }, () => createParticle(true));

        function createParticle(randomY) {
            const isHeart = Math.random() < 0.28;
            return {
                x: Math.random() * width,
                y: randomY ? Math.random() * height : -24,
                size: isHeart ? 7 + Math.random() * 7 : 6 + Math.random() * 7,
                speedY: 0.35 + Math.random() * 0.65,
                speedX: -0.25 + Math.random() * 0.5,
                swayAmp: 0.4 + Math.random() * 0.7,
                swayPhase: Math.random() * Math.PI * 2,
                rot: Math.random() * Math.PI * 2,
                rotSpeed: -0.015 + Math.random() * 0.03,
                alpha: isHeart ? 0.22 + Math.random() * 0.25 : 0.35 + Math.random() * 0.35,
                color: palette[Math.floor(Math.random() * palette.length)],
                isHeart,
            };
        }

        window.addEventListener('resize', () => {
            ({ width, height, ctx } = resizeCanvas(canvas));
        });

        function tick() {
            ctx.clearRect(0, 0, width, height);
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.swayPhase += 0.018;
                p.x += p.speedX + Math.sin(p.swayPhase) * p.swayAmp;
                p.y += p.speedY;
                p.rot += p.rotSpeed;

                if (p.y > height + 30 || p.x < -40 || p.x > width + 40) {
                    particles[i] = createParticle(false);
                    continue;
                }

                if (p.isHeart) {
                    drawHeart(ctx, p.x, p.y - p.size / 2, p.size, p.color, p.alpha, p.rot * 0.3);
                } else {
                    drawPetal(ctx, p.x, p.y, p.size, p.color, p.alpha, p.rot);
                }
            }
            window.requestAnimationFrame(tick);
        }

        window.requestAnimationFrame(tick);
    })();

    /* ----------------------------------------------------------------------
       2. Subtle Click/Tap Floating Heart & Sparkle Micro-interaction
       ---------------------------------------------------------------------- */
    if (!prefersReducedMotion) {
        const microSymbols = ['❤', '✦', '✿', '♡'];
        document.addEventListener('pointerdown', (event) => {
            if (event.button !== 0 && event.pointerType === 'mouse') {
                return;
            }
            const sparkle = document.createElement('span');
            sparkle.className = 'click-sparkle';
            sparkle.textContent = microSymbols[Math.floor(Math.random() * microSymbols.length)];
            sparkle.style.left = `${event.clientX}px`;
            sparkle.style.top = `${event.clientY}px`;
            sparkle.style.setProperty('--dx', `${(-18 + Math.random() * 36).toFixed(1)}px`);
            document.body.appendChild(sparkle);
            window.setTimeout(() => sparkle.remove(), 950);
        });
    }

    /* ----------------------------------------------------------------------
       3. Hydrate Locked Countdown View & Check Unlock State
       ---------------------------------------------------------------------- */
    setText('lockEyebrow', cfg.hero?.eyebrow || '');
    setText('lockTitle', cfg.hero?.countdownTitle || '');
    setText('lockSubtitle', cfg.hero?.countdownSubtitle || '');
    setText('lockForBadge', `For ${herName}`);
    setText('lockNote', cfg.hero?.countdownLockNote || '');

    const countdownLockView = document.getElementById('countdownLockView');
    const unlockedAppView = document.getElementById('unlockedAppView');
    let hasUnlocked = false;
    let countdownIntervalId = null;

    function padTwo(value) {
        return String(value).padStart(2, '0');
    }

    function unlockExperience() {
        if (hasUnlocked) {
            return;
        }
        hasUnlocked = true;
        if (countdownIntervalId) {
            window.clearInterval(countdownIntervalId);
            countdownIntervalId = null;
        }
        if (countdownLockView) {
            countdownLockView.hidden = true;
        }
        if (unlockedAppView) {
            unlockedAppView.hidden = false;
        }
        document.body.classList.remove('is-countdown-only');
        document.body.classList.add('is-unlocked');
        initUnlockedExperience();
    }

    function updateCountdown() {
        const remainingMs = targetTimestampMs - Date.now();
        if (remainingMs <= 0) {
            unlockExperience();
            return;
        }

        const totalSec = Math.floor(remainingMs / 1000);
        const days = Math.floor(totalSec / 86400);
        const hours = Math.floor((totalSec % 86400) / 3600);
        const minutes = Math.floor((totalSec % 3600) / 60);
        const seconds = totalSec % 60;

        setText('cdDays', padTwo(days));
        setText('cdHours', padTwo(hours));
        setText('cdMinutes', padTwo(minutes));
        setText('cdSeconds', padTwo(seconds));
    }

    if (Boolean(cfg.previewMode) || Date.now() >= targetTimestampMs) {
        unlockExperience();
    } else {
        updateCountdown();
        countdownIntervalId = window.setInterval(updateCountdown, 1000);
    }

    /* ----------------------------------------------------------------------
       4. Unlocked Birthday Experience
       ---------------------------------------------------------------------- */
    function initUnlockedExperience() {
        // Hydrate Overlay, Music, Home, Letter, Memories, Reasons, Cake, Footer
        setText('overlayEyebrow', cfg.overlay?.eyebrow || '');
        setText('overlayTitle', cfg.overlay?.headline || '');
        setText('overlaySubtext', cfg.overlay?.subtext || '');
        setText('openGiftBtnText', cfg.overlay?.buttonText || 'Open Your Gift');

        setText('musicTitle', cfg.music?.title || '');
        setText('musicStatus', cfg.music?.artist || '');
        const bgMusic = document.getElementById('bgMusic');
        const bgMusicSource = document.getElementById('bgMusicSource');
        if (bgMusic && bgMusicSource && cfg.music?.file) {
            bgMusicSource.src = cfg.music.file;
            bgMusic.load();
        }

        setText('celebrationEyebrow', cfg.hero?.celebrationEyebrow || '');
        setText('celebrationHeadline', personalize(cfg.hero?.celebrationHeadline || 'Happy Birthday, {name}!'));
        setText('celebrationSubtitle', cfg.hero?.celebrationSubtitle || '');

        // Build Top Tab Pills
        const tabNavList = document.getElementById('tabNavList');
        const tabOrder = ['home', 'letter', 'memories', 'reasons', 'wish'];
        if (tabNavList) {
            tabNavList.innerHTML = '';
            tabOrder.forEach((key, idx) => {
                const tabCfg = cfg.tabs?.[key] || {};
                const btn = document.createElement('button');
                btn.id = `tab-btn-${key}`;
                btn.className = `tab-pill${idx === 0 ? ' is-active' : ''}`;
                btn.type = 'button';
                btn.setAttribute('role', 'tab');
                btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
                btn.setAttribute('aria-controls', `panel-${key}`);
                btn.setAttribute('data-tab-target', key);
                btn.textContent = tabCfg.navLabel || key;
                tabNavList.appendChild(btn);
            });
        }

        // Build Home Hub Shortcut Buttons
        const hubGrid = document.getElementById('hubGrid');
        if (hubGrid) {
            hubGrid.innerHTML = '';
            ['letter', 'memories', 'reasons', 'wish'].forEach((key) => {
                const hubCfg = cfg.tabs?.[key] || {};
                const btn = document.createElement('button');
                btn.className = 'hub-btn';
                btn.type = 'button';
                btn.setAttribute('data-tab-target', key);

                const iconSpan = document.createElement('span');
                iconSpan.className = 'hub-icon';
                iconSpan.setAttribute('aria-hidden', 'true');
                iconSpan.textContent = hubCfg.icon || '❤';

                const copySpan = document.createElement('span');
                copySpan.className = 'hub-copy';

                const titleSpan = document.createElement('span');
                titleSpan.className = 'hub-title';
                titleSpan.textContent = hubCfg.cardTitle || '';

                const descSpan = document.createElement('span');
                descSpan.className = 'hub-desc';
                descSpan.textContent = hubCfg.cardDesc || '';

                copySpan.append(titleSpan, descSpan);

                const arrowSpan = document.createElement('span');
                arrowSpan.className = 'hub-arrow';
                arrowSpan.setAttribute('aria-hidden', 'true');
                arrowSpan.innerHTML = '&rarr;';

                btn.append(iconSpan, copySpan, arrowSpan);
                hubGrid.appendChild(btn);
            });
        }

        // Love Letter Labels
        setText('letterEyebrow', cfg.letter?.sectionEyebrow || '');
        setText('letterTitle', cfg.letter?.sectionTitle || '');
        setText('letterPrompt', cfg.letter?.envelopePrompt || '');
        setText('letterSignOff', cfg.letter?.signOff || '');
        setText('letterSender', yourName);

        // Memories Polaroid Grid
        const memories = Array.isArray(cfg.memories) ? cfg.memories : [];
        const polaroidGrid = document.getElementById('polaroidGrid');
        if (polaroidGrid) {
            polaroidGrid.innerHTML = '';
            memories.forEach((memory, index) => {
                const tiltDeg = (index % 2 === 0 ? -1.8 : 1.8) + ((index % 3) - 1) * 0.5;
                const figure = document.createElement('figure');
                figure.className = 'polaroid-card';
                figure.style.setProperty('--tilt', `${tiltDeg.toFixed(2)}deg`);

                const btn = document.createElement('button');
                btn.className = 'polaroid-btn';
                btn.type = 'button';
                btn.setAttribute('data-memory-index', String(index));
                btn.setAttribute('aria-label', `View memory: ${memory.caption || ''}`);

                const frame = document.createElement('span');
                frame.className = 'polaroid-frame';
                const img = document.createElement('img');
                img.src = memory.path || '';
                img.alt = memory.caption || 'Memory photo';
                img.loading = 'lazy';
                frame.appendChild(img);

                const captionEl = document.createElement('figcaption');
                captionEl.className = 'polaroid-caption';
                const dateEl = document.createElement('span');
                dateEl.className = 'polaroid-date';
                dateEl.textContent = memory.date || '';
                const textEl = document.createElement('span');
                textEl.className = 'polaroid-text';
                textEl.textContent = memory.caption || '';
                captionEl.append(dateEl, textEl);

                btn.append(frame, captionEl);
                figure.appendChild(btn);
                polaroidGrid.appendChild(figure);
            });
        }

        // Reasons Jar Labels
        const reasons = Array.isArray(cfg.reasons) ? cfg.reasons : [];
        setText('reasonsEyebrow', cfg.reasonsSection?.eyebrow || '');
        setText('reasonsTitle', cfg.reasonsSection?.title || '');
        setText('reasonsSubtitle', cfg.reasonsSection?.subtitle || '');
        setText('reasonCounter', `0 / ${reasons.length}`);
        setText('reasonText', cfg.reasonsSection?.initialMsg || '');
        setText('pickReasonBtnText', cfg.reasonsSection?.buttonText || 'Open a Reason');

        // Cake & Wish Labels
        setText('cakeEyebrow', cfg.cake?.eyebrow || '');
        setText('cakeTitle', cfg.cake?.title || '');
        setText('cakeSubtitle', cfg.cake?.subtitle || '');
        setText('blowCandlesBtn', `✨ ${cfg.cake?.buttonText || 'Make a Wish & Blow Candles'}`);
        setText('relightCandlesBtn', cfg.cake?.relightText || 'Relight the Candles');
        setText('wishTitle', cfg.cake?.wishTitle || '');
        setText('wishMessage', cfg.cake?.wishMessage || '');

        setText('footerNote', personalize(cfg.footer?.note || ''));

        /* ------------------------------------------------------------------
           Confetti Burst
           ------------------------------------------------------------------ */
        const launchConfetti = (() => {
            const canvas = document.getElementById('confettiCanvas');
            if (!canvas) {
                return () => {};
            }

            let { width, height, ctx } = resizeCanvas(canvas);
            let pieces = [];
            let rafId = null;
            const colors = ['#E91E63', '#D81B60', '#F48FB1', '#FCE4EC', '#FFD3C1', '#D98A82', '#FFF9FA'];

            window.addEventListener('resize', () => {
                ({ width, height, ctx } = resizeCanvas(canvas));
            });

            function frame() {
                if (!ctx) {
                    return;
                }
                ctx.clearRect(0, 0, width, height);
                pieces = pieces.filter((p) => p.alpha > 0.02 && p.y < height + 50);

                for (const p of pieces) {
                    p.vy += p.gravity;
                    p.vx *= 0.992;
                    p.x += p.vx;
                    p.y += p.vy;
                    p.rot += p.rotSpeed;
                    if (p.y > height * 0.72) {
                        p.alpha -= 0.015;
                    }

                    if (p.kind === 'heart') {
                        drawHeart(ctx, p.x, p.y, p.size, p.color, p.alpha, p.rot);
                    } else if (p.kind === 'blossom') {
                        drawBlossom(ctx, p.x, p.y, p.size * 0.58, p.color, p.alpha, p.rot);
                    } else {
                        ctx.save();
                        ctx.translate(p.x, p.y);
                        ctx.rotate(p.rot);
                        ctx.globalAlpha = p.alpha;
                        ctx.fillStyle = p.color;
                        ctx.fillRect(-p.size * 0.45, -p.size * 0.22, p.size * 0.9, p.size * 0.44);
                        ctx.restore();
                    }
                }

                if (pieces.length > 0) {
                    rafId = window.requestAnimationFrame(frame);
                } else {
                    rafId = null;
                    ctx.clearRect(0, 0, width, height);
                }
            }

            return function trigger(total = 95) {
                if (prefersReducedMotion || !ctx) {
                    return;
                }
                const kinds = ['heart', 'blossom', 'ribbon'];
                for (let i = 0; i < total; i++) {
                    const fromLeft = i % 2 === 0;
                    const originX = fromLeft ? width * (0.2 + Math.random() * 0.25) : width * (0.55 + Math.random() * 0.25);
                    pieces.push({
                        x: originX,
                        y: height * (0.25 + Math.random() * 0.2),
                        vx: -4.5 + Math.random() * 9,
                        vy: -6 - Math.random() * 7,
                        gravity: 0.14 + Math.random() * 0.08,
                        size: 9 + Math.random() * 9,
                        rot: Math.random() * Math.PI * 2,
                        rotSpeed: -0.09 + Math.random() * 0.18,
                        alpha: 0.95,
                        color: colors[Math.floor(Math.random() * colors.length)],
                        kind: kinds[Math.floor(Math.random() * kinds.length)],
                    });
                }
                if (!rafId) {
                    rafId = window.requestAnimationFrame(frame);
                }
            };
        })();

        /* ------------------------------------------------------------------
           Music Player & Pre-Entry Overlay
           ------------------------------------------------------------------ */
        const musicPlayer = document.getElementById('musicPlayer');
        const musicToggleBtn = document.getElementById('musicToggleBtn');
        const musicStatus = document.getElementById('musicStatus');
        const defaultArtistText = cfg.music?.artist || '';
        let isAudioMissing = false;

        function setPlayingState(playing) {
            if (!musicPlayer || !musicToggleBtn) {
                return;
            }
            musicPlayer.classList.toggle('is-playing', playing);
            musicToggleBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
        }

        async function tryPlayMusic() {
            if (!bgMusic) {
                return;
            }
            try {
                bgMusic.volume = 0.65;
                await bgMusic.play();
                isAudioMissing = false;
                setPlayingState(true);
                if (musicStatus) {
                    musicStatus.textContent = defaultArtistText;
                }
            } catch {
                setPlayingState(false);
                if (isAudioMissing && musicStatus) {
                    musicStatus.textContent = 'Add assets/audio/song.mp3';
                }
            }
        }

        if (bgMusic) {
            if (bgMusicSource) {
                bgMusicSource.addEventListener('error', () => {
                    isAudioMissing = true;
                    setPlayingState(false);
                    if (musicStatus) {
                        musicStatus.textContent = 'Add assets/audio/song.mp3';
                    }
                });
            }
            bgMusic.addEventListener('play', () => setPlayingState(true));
            bgMusic.addEventListener('pause', () => setPlayingState(false));
        }

        if (musicToggleBtn && bgMusic) {
            musicToggleBtn.addEventListener('click', () => {
                if (bgMusic.paused) {
                    tryPlayMusic();
                } else {
                    bgMusic.pause();
                }
            });
        }

        const entryOverlay = document.getElementById('entryOverlay');
        const openGiftBtn = document.getElementById('openGiftBtn');

        if (openGiftBtn && entryOverlay) {
            openGiftBtn.addEventListener('click', () => {
                entryOverlay.classList.add('is-leaving');
                tryPlayMusic();
                window.setTimeout(() => launchConfetti(110), 380);
                window.setTimeout(() => {
                    entryOverlay.classList.add('is-hidden');
                }, 850);
            });
        }

        const replayConfettiBtn = document.getElementById('replayConfettiBtn');
        if (replayConfettiBtn) {
            replayConfettiBtn.addEventListener('click', () => launchConfetti(110));
        }

        /* ------------------------------------------------------------------
           Single-Screen Tab Switching
           ------------------------------------------------------------------ */
        const tabPills = document.querySelectorAll('.tab-pill[data-tab-target]');
        const tabPanels = document.querySelectorAll('.tab-panel[id^="panel-"]');

        function switchTab(targetKey) {
            const targetPanel = document.getElementById(`panel-${targetKey}`);
            if (!targetPanel) {
                return;
            }

            tabPills.forEach((pill) => {
                const isMatch = pill.getAttribute('data-tab-target') === targetKey;
                pill.classList.toggle('is-active', isMatch);
                pill.setAttribute('aria-selected', isMatch ? 'true' : 'false');
                if (isMatch) {
                    pill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                }
            });

            tabPanels.forEach((panel) => {
                const isMatch = panel === targetPanel;
                panel.classList.toggle('is-active', isMatch);
                panel.hidden = !isMatch;
                if (isMatch) {
                    const card = panel.querySelector('.stage-card');
                    if (card) {
                        card.scrollTop = 0;
                    }
                }
            });
        }

        document.querySelectorAll('[data-tab-target]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const targetKey = btn.getAttribute('data-tab-target');
                if (targetKey) {
                    switchTab(targetKey);
                }
            });
        });

        /* ------------------------------------------------------------------
           Interactive Love Letter (Typewriter Effect)
           ------------------------------------------------------------------ */
        const letterTrigger = document.getElementById('letterTrigger');
        const letterPaper = document.getElementById('letterPaper');
        const letterSalutation = document.getElementById('letterSalutation');
        const letterBody = document.getElementById('letterBody');
        const letterSignature = document.getElementById('letterSignature');
        const letterSkipBtn = document.getElementById('letterSkipBtn');
        const letterReplayBtn = document.getElementById('letterReplayBtn');

        let typingTimer = null;
        let isTyping = false;

        function finishLetterImmediately() {
            if (typingTimer) {
                window.clearTimeout(typingTimer);
                typingTimer = null;
            }
            isTyping = false;

            if (letterSalutation) {
                letterSalutation.textContent = personalize(cfg.letter?.salutation || '');
            }
            if (letterBody) {
                letterBody.innerHTML = '';
                (cfg.letter?.paragraphs || []).forEach((text) => {
                    const p = document.createElement('p');
                    p.textContent = text;
                    letterBody.appendChild(p);
                });
            }
            if (letterSignature) letterSignature.classList.remove('is-hidden');
            if (letterSkipBtn) letterSkipBtn.classList.add('is-hidden');
            if (letterReplayBtn) letterReplayBtn.classList.remove('is-hidden');
        }

        function startLetterTypewriter() {
            if (!letterSalutation || !letterBody || !letterSignature) {
                return;
            }
            if (prefersReducedMotion) {
                finishLetterImmediately();
                return;
            }

            if (typingTimer) {
                window.clearTimeout(typingTimer);
            }

            isTyping = true;
            letterSalutation.textContent = '';
            letterBody.innerHTML = '';
            letterSignature.classList.add('is-hidden');
            if (letterSkipBtn) letterSkipBtn.classList.remove('is-hidden');
            if (letterReplayBtn) letterReplayBtn.classList.add('is-hidden');

            const cursor = document.createElement('span');
            cursor.className = 'typing-cursor';
            cursor.setAttribute('aria-hidden', 'true');

            const queue = [
                { target: letterSalutation, text: personalize(cfg.letter?.salutation || '') },
                ...(cfg.letter?.paragraphs || []).map((text) => {
                    const p = document.createElement('p');
                    letterBody.appendChild(p);
                    return { target: p, text };
                }),
            ];

            let itemIdx = 0;
            let charIdx = 0;

            function step() {
                if (!isTyping) {
                    return;
                }
                if (itemIdx >= queue.length) {
                    cursor.remove();
                    isTyping = false;
                    letterSignature.classList.remove('is-hidden');
                    if (letterSkipBtn) letterSkipBtn.classList.add('is-hidden');
                    if (letterReplayBtn) letterReplayBtn.classList.remove('is-hidden');
                    return;
                }

                const current = queue[itemIdx];
                if (charIdx === 0) {
                    current.target.appendChild(cursor);
                }

                if (charIdx < current.text.length) {
                    const ch = current.text.charAt(charIdx);
                    cursor.before(document.createTextNode(ch));
                    charIdx++;
                    const delay = ch === '.' || ch === ',' || ch === '—' ? 55 : 22;
                    typingTimer = window.setTimeout(step, delay);
                } else {
                    itemIdx++;
                    charIdx = 0;
                    typingTimer = window.setTimeout(step, 260);
                }
            }

            step();
        }

        if (letterTrigger && letterPaper) {
            letterTrigger.addEventListener('click', () => {
                letterTrigger.setAttribute('aria-expanded', 'true');
                letterTrigger.classList.add('is-hidden');
                letterPaper.classList.remove('is-hidden');
                startLetterTypewriter();
            });
        }

        if (letterSkipBtn) letterSkipBtn.addEventListener('click', finishLetterImmediately);
        if (letterReplayBtn) letterReplayBtn.addEventListener('click', startLetterTypewriter);

        /* ------------------------------------------------------------------
           Our Memories Lightbox
           ------------------------------------------------------------------ */
        const lightboxModal = document.getElementById('lightboxModal');
        const lightboxImg = document.getElementById('lightboxImg');
        const lightboxDate = document.getElementById('lightboxDate');
        const lightboxCaption = document.getElementById('lightboxCaption');
        const lightboxClose = document.getElementById('lightboxClose');
        const lightboxPrev = document.getElementById('lightboxPrev');
        const lightboxNext = document.getElementById('lightboxNext');
        let currentMemoryIdx = 0;

        function showMemory(index) {
            if (!memories.length || !lightboxImg || !lightboxDate || !lightboxCaption) {
                return;
            }
            currentMemoryIdx = (index + memories.length) % memories.length;
            const item = memories[currentMemoryIdx];
            lightboxImg.src = item.path || '';
            lightboxImg.alt = item.caption || 'Memory photo';
            lightboxDate.textContent = item.date || '';
            lightboxCaption.textContent = item.caption || '';
        }

        function openLightbox(index) {
            if (!lightboxModal) {
                return;
            }
            showMemory(index);
            lightboxModal.classList.remove('is-hidden');
        }

        function closeLightbox() {
            if (lightboxModal) {
                lightboxModal.classList.add('is-hidden');
            }
        }

        document.querySelectorAll('.polaroid-btn[data-memory-index]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const idx = Number(btn.getAttribute('data-memory-index') || '0');
                openLightbox(idx);
            });
        });

        if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
        if (lightboxPrev) lightboxPrev.addEventListener('click', () => showMemory(currentMemoryIdx - 1));
        if (lightboxNext) lightboxNext.addEventListener('click', () => showMemory(currentMemoryIdx + 1));

        document.querySelectorAll('[data-lightbox-close]').forEach((el) => {
            el.addEventListener('click', closeLightbox);
        });

        window.addEventListener('keydown', (event) => {
            if (!lightboxModal || lightboxModal.classList.contains('is-hidden')) {
                return;
            }
            if (event.key === 'Escape') {
                closeLightbox();
            } else if (event.key === 'ArrowLeft') {
                showMemory(currentMemoryIdx - 1);
            } else if (event.key === 'ArrowRight') {
                showMemory(currentMemoryIdx + 1);
            }
        });

        /* ------------------------------------------------------------------
           "Reasons Why I Love You" Surprise Jar
           ------------------------------------------------------------------ */
        const pickReasonBtn = document.getElementById('pickReasonBtn');
        const reasonText = document.getElementById('reasonText');
        const reasonCounter = document.getElementById('reasonCounter');
        const jarCard = document.querySelector('.jar-card');
        const jarBurstZone = document.getElementById('jarBurstZone');

        let shuffledIndices = [];
        let shownCount = 0;

        function refillReasonsQueue() {
            shuffledIndices = reasons.map((_, idx) => idx);
            for (let i = shuffledIndices.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [shuffledIndices[i], shuffledIndices[j]] = [shuffledIndices[j], shuffledIndices[i]];
            }
        }

        function spawnJarHearts() {
            if (!jarBurstZone || prefersReducedMotion) {
                return;
            }
            const symbols = ['❤', '✿', '✦'];
            for (let i = 0; i < 10; i++) {
                const el = document.createElement('span');
                el.className = 'burst-heart';
                el.textContent = symbols[i % symbols.length];
                const angle = -Math.PI * 0.15 - Math.random() * Math.PI * 0.7;
                const distance = 60 + Math.random() * 85;
                el.style.setProperty('--bx', `${Math.cos(angle) * distance}px`);
                el.style.setProperty('--by', `${Math.sin(angle) * distance}px`);
                el.style.setProperty('--br', `${(-25 + Math.random() * 50).toFixed(0)}deg`);
                jarBurstZone.appendChild(el);
                window.setTimeout(() => el.remove(), 1050);
            }
        }

        if (pickReasonBtn && reasonText && reasons.length > 0) {
            pickReasonBtn.addEventListener('click', () => {
                if (shuffledIndices.length === 0) {
                    refillReasonsQueue();
                    shownCount = 0;
                }

                const nextIndex = shuffledIndices.pop();
                shownCount += 1;

                if (jarCard) {
                    jarCard.classList.add('is-popping');
                    window.setTimeout(() => jarCard.classList.remove('is-popping'), 320);
                }

                spawnJarHearts();
                reasonText.classList.add('is-updating');

                window.setTimeout(() => {
                    reasonText.textContent = reasons[nextIndex];
                    if (reasonCounter) {
                        reasonCounter.textContent = `${shownCount} / ${reasons.length}`;
                    }
                    reasonText.classList.remove('is-updating');
                }, 190);
            });
        }

        /* ------------------------------------------------------------------
           Interactive Birthday Cake / Make a Wish
           ------------------------------------------------------------------ */
        const birthdayCake = document.getElementById('birthdayCake');
        const blowCandlesBtn = document.getElementById('blowCandlesBtn');
        const relightCandlesBtn = document.getElementById('relightCandlesBtn');
        const wishReveal = document.getElementById('wishReveal');

        if (birthdayCake && blowCandlesBtn && wishReveal) {
            blowCandlesBtn.addEventListener('click', () => {
                birthdayCake.classList.add('is-blown');
                blowCandlesBtn.classList.add('is-hidden');
                if (relightCandlesBtn) {
                    relightCandlesBtn.classList.remove('is-hidden');
                }
                window.setTimeout(() => {
                    wishReveal.classList.remove('is-hidden');
                    launchConfetti(130);
                }, 420);
            });
        }

        if (birthdayCake && relightCandlesBtn && blowCandlesBtn) {
            relightCandlesBtn.addEventListener('click', () => {
                birthdayCake.classList.remove('is-blown');
                relightCandlesBtn.classList.add('is-hidden');
                blowCandlesBtn.classList.remove('is-hidden');
            });
        }
    }
})();
