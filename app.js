document.addEventListener('DOMContentLoaded', () => {

  // --- 100 PROMISES DATA ---
  const promises = [
    // --- CATEGORY: loyalty (1 - 25) ---
    { id: 1, category: 'loyalty', catLabel: 'Loyalty & Trust', text: 'I promise to always be completely loyal to you, through every chapter of our lives.' },
    { id: 2, category: 'loyalty', catLabel: 'Loyalty & Trust', text: 'I promise that no matter how many miles separate us, I won\'t even see or think about other girls; you are the only one for me.' },
    { id: 3, category: 'loyalty', catLabel: 'Loyalty & Trust', text: 'I promise that my eyes and my heart will only ever belong to you, Aqsa.' },
    { id: 4, category: 'loyalty', catLabel: 'Loyalty & Trust', text: 'I promise that no other woman will ever occupy the space in my heart that is yours.' },
    { id: 5, category: 'loyalty', catLabel: 'Loyalty & Trust', text: 'I promise to stay absolutely faithful to you, proving that our love is stronger than any physical distance.' },
    { id: 6, category: 'loyalty', catLabel: 'Loyalty & Trust', text: 'I promise that my loyalty to you will never waver, not even for a fraction of a second.' },
    { id: 7, category: 'loyalty', catLabel: 'Loyalty & Trust', text: 'I promise that you will never have to doubt my fidelity or question my intentions.' },
    { id: 8, category: 'loyalty', catLabel: 'Loyalty & Trust', text: 'I promise to build a foundation of unbreakable trust that you can always rely on.' },
    { id: 9, category: 'loyalty', catLabel: 'Loyalty & Trust', text: 'I promise to guard our relationship with my entire life, keeping it safe from the world.' },
    { id: 10, category: 'loyalty', catLabel: 'Loyalty & Trust', text: 'I promise to tell you everything, keeping our communication open and honest so physical distance never becomes emotional distance.' },
    { id: 11, category: 'loyalty', catLabel: 'Loyalty & Trust', text: 'I promise that you are my starting point and my final destination, always.' },
    { id: 12, category: 'loyalty', catLabel: 'Loyalty & Trust', text: 'I promise to defend your honor and our love in front of anyone, anytime.' },
    { id: 13, category: 'loyalty', catLabel: 'Loyalty & Trust', text: 'I promise that my love for you is exclusive, complete, and unyielding.' },
    { id: 14, category: 'loyalty', catLabel: 'Loyalty & Trust', text: 'I promise to never give anyone else the attention, care, and looks that belong solely to you.' },
    { id: 15, category: 'loyalty', catLabel: 'Loyalty & Trust', text: 'I promise to remain steadfast in my devotion to you, no matter what challenges we face.' },
    { id: 16, category: 'loyalty', catLabel: 'Loyalty & Trust', text: 'I promise to choose you every single day, over and over, without hesitation.' },
    { id: 17, category: 'loyalty', catLabel: 'Loyalty & Trust', text: 'I promise to keep my promises to you, treating your trust as my most sacred duty.' },
    { id: 18, category: 'loyalty', catLabel: 'Loyalty & Trust', text: 'I promise that the bond we share will remain pure, exclusive, and protected.' },
    { id: 19, category: 'loyalty', catLabel: 'Loyalty & Trust', text: 'I promise that my heart will remain closed to the world and open only to you.' },
    { id: 20, category: 'loyalty', catLabel: 'Loyalty & Trust', text: 'I promise that no local distractions or distance will ever turn my head or heart away from you, Aqsa.' },
    { id: 21, category: 'loyalty', catLabel: 'Loyalty & Trust', text: 'I promise that my devotion to you is absolute, today, tomorrow, and forever.' },
    { id: 22, category: 'loyalty', catLabel: 'Loyalty & Trust', text: 'I promise to remind you of my loyalty whenever you feel anxious or insecure.' },
    { id: 23, category: 'loyalty', catLabel: 'Loyalty & Trust', text: 'I promise to never let anyone or anything compromise the love we have.' },
    { id: 24, category: 'loyalty', catLabel: 'Loyalty & Trust', text: 'I promise to cherish the trust you place in me and never take it for granted.' },
    { id: 25, category: 'loyalty', catLabel: 'Loyalty & Trust', text: 'I promise that you are my only choice, and there will never be a second option.' },

    // --- CATEGORY: future (26 - 50) ---
    { id: 26, category: 'future', catLabel: 'Future & Marriage', text: 'I promise to marry you, Aqsa, and make you my wife.' },
    { id: 27, category: 'future', catLabel: 'Future & Marriage', text: 'I promise that if I cannot marry you, I will never marry anyone else in this lifetime.' },
    { id: 28, category: 'future', catLabel: 'Future & Marriage', text: 'I promise to hold your hand as we walk down the aisle and enter our future together.' },
    { id: 29, category: 'future', catLabel: 'Future & Marriage', text: 'I promise to build a warm, loving home with you, filled with laughter and safety.' },
    { id: 30, category: 'future', catLabel: 'Future & Marriage', text: 'I promise to stand by your side as your husband, protecting you and supporting your dreams.' },
    { id: 31, category: 'future', catLabel: 'Future & Marriage', text: 'I promise to grow old with you, counting every gray hair as a mark of our shared journey.' },
    { id: 32, category: 'future', catLabel: 'Future & Marriage', text: 'I promise to support your family as my own, building a bridge of love between us.' },
    { id: 33, category: 'future', catLabel: 'Future & Marriage', text: 'I promise that our future children will know how deeply and passionately their father loved their mother.' },
    { id: 34, category: 'future', catLabel: 'Future & Marriage', text: 'I promise to share all my successes and face all my failures with you by my side.' },
    { id: 35, category: 'future', catLabel: 'Future & Marriage', text: 'I promise to make our wedding day the beginning of a lifetime of beautiful memories.' },
    { id: 36, category: 'future', catLabel: 'Future & Marriage', text: 'I promise to plan our future together, making sure your dreams are always integrated into my plans.' },
    { id: 37, category: 'future', catLabel: 'Future & Marriage', text: 'I promise to fight for our marriage and our future, never taking the easy way out.' },
    { id: 38, category: 'future', catLabel: 'Future & Marriage', text: 'I promise to count down the days until we wake up next to each other every single morning, ending the distance forever.' },
    { id: 39, category: 'future', catLabel: 'Future & Marriage', text: 'I promise that my ultimate goal in life is to be the husband you deserve, Aqsa.' },
    { id: 40, category: 'future', catLabel: 'Future & Marriage', text: 'I promise to build a legacy of love, respect, and kindness with you.' },
    { id: 41, category: 'future', catLabel: 'Future & Marriage', text: 'I promise to stand by your side in front of the world, proud to call you my wife.' },
    { id: 42, category: 'future', catLabel: 'Future & Marriage', text: 'I promise to share my name, my home, and my heart with you fully.' },
    { id: 43, category: 'future', catLabel: 'Future & Marriage', text: 'I promise to walk through every storm of life hand-in-hand with you.' },
    { id: 44, category: 'future', catLabel: 'Future & Marriage', text: 'I promise that this distance is only temporary, and my commitment to our marriage and future reunion grows stronger every day.' },
    { id: 45, category: 'future', catLabel: 'Future & Marriage', text: 'I promise to create a sanctuary of peace in our home where you can always feel safe.' },
    { id: 46, category: 'future', catLabel: 'Future & Marriage', text: 'I promise to support your career, your passions, and your personal growth forever.' },
    { id: 47, category: 'future', catLabel: 'Future & Marriage', text: 'I promise that we will build our lives on our own terms, fueled by our shared dreams.' },
    { id: 48, category: 'future', catLabel: 'Future & Marriage', text: 'I promise to face old age with you, holding your wrinkled hand with the same passion as today.' },
    { id: 49, category: 'future', catLabel: 'Future & Marriage', text: 'I promise that our love will only grow stronger with each passing year of marriage.' },
    { id: 50, category: 'future', catLabel: 'Future & Marriage', text: 'I promise that my commitment to marrying you is set in stone, and nothing can change it.' },

    // --- CATEGORY: care (51 - 75) ---
    { id: 51, category: 'care', catLabel: 'Love & Care', text: 'I promise to take care of you in sickness and health, offering comfort and care whenever you need it.' },
    { id: 52, category: 'care', catLabel: 'Love & Care', text: 'I promise to listen to you, not just to respond, but to truly understand your thoughts and feelings.' },
    { id: 53, category: 'care', catLabel: 'Love & Care', text: 'I promise to protect your peace of mind and do everything I can to reduce your worries.' },
    { id: 54, category: 'care', catLabel: 'Love & Care', text: 'I promise to comfort you through the distance, being there for you on every call, text, or video screen whenever you feel lonely.' },
    { id: 55, category: 'care', catLabel: 'Love & Care', text: 'I promise to make you laugh every single day, keeping your beautiful smile alive.' },
    { id: 56, category: 'care', catLabel: 'Love & Care', text: 'I promise to pay attention to the little things—how you take your tea, what makes you smile, what calms you down.' },
    { id: 57, category: 'care', catLabel: 'Love & Care', text: 'I promise to support you when you are tired, stepping in to lift the weight off your shoulders.' },
    { id: 58, category: 'care', catLabel: 'Love & Care', text: 'I promise to celebrate your smallest victories and cheer you on in everything you do.' },
    { id: 59, category: 'care', catLabel: 'Love & Care', text: 'I promise to give you space when you need it, and hold you close when you want it.' },
    { id: 60, category: 'care', catLabel: 'Love & Care', text: 'I promise to be your safe haven, a place where you can be completely yourself without fear of judgment.' },
    { id: 61, category: 'care', catLabel: 'Love & Care', text: 'I promise to dry your tears and replace them with joy, laughter, and security.' },
    { id: 62, category: 'care', catLabel: 'Love & Care', text: 'I promise to learn and grow with you, adapting to the changes that life brings us.' },
    { id: 63, category: 'care', catLabel: 'Love & Care', text: 'I promise to respect your opinions and seek your advice in all major life decisions.' },
    { id: 64, category: 'care', catLabel: 'Love & Care', text: 'I promise to prioritize your health, happiness, and well-being above my own.' },
    { id: 65, category: 'care', catLabel: 'Love & Care', text: 'I promise to remember that we are a team, and I will never leave you to fight a battle alone.' },
    { id: 66, category: 'care', catLabel: 'Love & Care', text: 'I promise to treat you with gentleness, patience, and kindness, even during difficult times.' },
    { id: 67, category: 'care', catLabel: 'Love & Care', text: 'I promise to be your biggest fan and your most reliable anchor, Aqsa.' },
    { id: 68, category: 'care', catLabel: 'Love & Care', text: 'I promise to support your mental peace, helping you navigate through anxiety and stress.' },
    { id: 69, category: 'care', catLabel: 'Love & Care', text: 'I promise to always tell you how beautiful you are, inside and out.' },
    { id: 70, category: 'care', catLabel: 'Love & Care', text: 'I promise to cherish every phone call, late-night FaceTime, and simple message we share, making every second across the miles count.' },
    { id: 71, category: 'care', catLabel: 'Love & Care', text: 'I promise to keep our romance alive, never letting the spark fade away.' },
    { id: 72, category: 'care', catLabel: 'Love & Care', text: 'I promise to value your dreams and help you achieve them, step by step.' },
    { id: 73, category: 'care', catLabel: 'Love & Care', text: 'I promise to make our love feel like home—warm, comforting, and absolutely safe.' },
    { id: 74, category: 'care', catLabel: 'Love & Care', text: 'I promise to apologize when I am wrong and work hard to make things right.' },
    { id: 75, category: 'care', catLabel: 'Love & Care', text: 'I promise to protect your heart as if it were my own, guarding it with absolute tenderness.' },

    // --- CATEGORY: devotion (76 - 100) ---
    { id: 76, category: 'devotion', catLabel: 'Pure Devotion', text: 'I promise that my love for you is unconditional, independent of circumstances or moods.' },
    { id: 77, category: 'devotion', catLabel: 'Pure Devotion', text: 'I promise to adore you for who you are, including your flaws, quirks, and imperfections.' },
    { id: 78, category: 'devotion', catLabel: 'Pure Devotion', text: 'I promise that you will always be the first person I want to talk to, whether in joy or in sorrow.' },
    { id: 79, category: 'devotion', catLabel: 'Pure Devotion', text: 'I promise that you are my peace, my comfort, and my favorite part of every day.' },
    { id: 80, category: 'devotion', catLabel: 'Pure Devotion', text: 'I promise to love you even when we disagree, never letting anger overshadow our bond.' },
    { id: 81, category: 'devotion', catLabel: 'Pure Devotion', text: 'I promise to write our love story with patience, devotion, and absolute sincerity.' },
    { id: 82, category: 'devotion', catLabel: 'Pure Devotion', text: 'I promise that my heart will beat only for you, Aqsa, as long as I live.' },
    { id: 83, category: 'devotion', catLabel: 'Pure Devotion', text: 'I promise to choose you over and over, because you are my soulmate.' },
    { id: 84, category: 'devotion', catLabel: 'Pure Devotion', text: 'I promise to stand by you when the world turns away, being your shield and comfort.' },
    { id: 85, category: 'devotion', catLabel: 'Pure Devotion', text: 'I promise that my devotion to you is not temporary; it is a lifetime commitment.' },
    { id: 86, category: 'devotion', catLabel: 'Pure Devotion', text: 'I promise to thank the universe daily for bringing you into my life.' },
    { id: 87, category: 'devotion', catLabel: 'Pure Devotion', text: 'I promise that this distance only proves how deep and unbreakable our love truly is, making us stronger.' },
    { id: 88, category: 'devotion', catLabel: 'Pure Devotion', text: 'I promise to keep falling in love with you, every single day.' },
    { id: 89, category: 'devotion', catLabel: 'Pure Devotion', text: 'I promise that you will always be my number one priority in life.' },
    { id: 90, category: 'devotion', catLabel: 'Pure Devotion', text: 'I promise to pray for your happiness, safety, and health in every prayer.' },
    { id: 91, category: 'devotion', catLabel: 'Pure Devotion', text: 'I promise that you are the light that guides me through my darkest times.' },
    { id: 92, category: 'devotion', catLabel: 'Pure Devotion', text: 'I promise to love you with a depth that words can never fully capture.' },
    { id: 93, category: 'devotion', catLabel: 'Pure Devotion', text: 'I promise that my soul will always recognize and seek yours.' },
    { id: 94, category: 'devotion', catLabel: 'Pure Devotion', text: 'I promise to make every single second of our physical reunions count, saving up every hug and kiss for when we meet.' },
    { id: 95, category: 'devotion', catLabel: 'Pure Devotion', text: 'I promise that my loyalty is not a chore; it is the natural beat of my heart for you.' },
    { id: 96, category: 'devotion', catLabel: 'Pure Devotion', text: 'I promise to keep my love for you fresh and glowing, year after year.' },
    { id: 97, category: 'devotion', catLabel: 'Pure Devotion', text: 'I promise that you are my anchor in this chaotic world, Aqsa.' },
    { id: 98, category: 'devotion', catLabel: 'Pure Devotion', text: 'I promise to keep proving my love to you, not just through words, but through my actions.' },
    { id: 99, category: 'devotion', catLabel: 'Pure Devotion', text: 'I promise that you are my home, and with you is where I always want to be.' },
    { id: 100, category: 'devotion', catLabel: 'Pure Devotion', text: 'I promise that I will love you, protect you, and cherish you until my very last breath.' }
  ];

  // --- STATE VARIABLES ---
  let readPromises = new Set();
  let currentDeckIndex = 0; // Starts at promise 0 (id 1)

  // Load progress from local storage
  const loadProgress = () => {
    const stored = localStorage.getItem('aqsa_read_vows');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        readPromises = new Set(parsed);
      } catch (e) {
        console.error('Error loading progress:', e);
      }
    }
  };

  // Save progress to local storage
  const saveProgress = () => {
    localStorage.setItem('aqsa_read_vows', JSON.stringify([...readPromises]));
    updateProgressBar();
  };

  // Update progress elements
  const barFill = document.getElementById('bar-fill');
  const progressText = document.getElementById('progress-text');

  const updateProgressBar = () => {
    const count = readPromises.size;
    const percentage = (count / 100) * 100;
    if (barFill) barFill.style.width = `${percentage}%`;
    if (progressText) progressText.textContent = `${count} / 100`;
  };

  // --- INTERACTIVE DECK (RANDOM DISPLAY) ---
  const flipperCard = document.getElementById('flipper-card');
  const deckNum = document.getElementById('deck-num');
  const deckText = document.getElementById('deck-text');

  const prevBtn = document.getElementById('prev-deck-btn');
  const nextBtn = document.getElementById('next-deck-btn');
  const randomBtn = document.getElementById('random-deck-btn');

  const displayDeckPromise = (index) => {
    const vow = promises[index];
    if (!vow) return;

    // Flip card back first if it was flipped to avoid glitchy transition
    if (flipperCard.classList.contains('flipped')) {
      flipperCard.classList.remove('flipped');
      setTimeout(() => {
        deckNum.textContent = `Promise #${vow.id}`;
        deckText.textContent = vow.text;
        flipperCard.classList.add('flipped');
        
        // Auto mark as read when displayed in deck
        markPromiseRead(vow.id);
      }, 300);
    } else {
      deckNum.textContent = `Promise #${vow.id}`;
      deckText.textContent = vow.text;
      
      // Add a slight delay before flipping automatically for an elegant effect
      setTimeout(() => {
        flipperCard.classList.add('flipped');
        markPromiseRead(vow.id);
      }, 200);
    }
  };

  if (flipperCard) {
    flipperCard.addEventListener('click', () => {
      if (!flipperCard.classList.contains('flipped')) {
        displayDeckPromise(currentDeckIndex);
      } else {
        flipperCard.classList.remove('flipped');
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentDeckIndex = (currentDeckIndex - 1 + promises.length) % promises.length;
      displayDeckPromise(currentDeckIndex);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentDeckIndex = (currentDeckIndex + 1) % promises.length;
      displayDeckPromise(currentDeckIndex);
    });
  }

  if (randomBtn) {
    randomBtn.addEventListener('click', () => {
      let nextIndex;
      do {
        nextIndex = Math.floor(Math.random() * promises.length);
      } while (nextIndex === currentDeckIndex && promises.length > 1);
      currentDeckIndex = nextIndex;
      displayDeckPromise(currentDeckIndex);
    });
  }


  // --- 100 PROMISES GRID & ARCHIVE ---
  const promisesContainer = document.getElementById('promises-container');
  const searchBox = document.getElementById('search-box');

  let searchQuery = '';

  const renderGrid = () => {
    if (!promisesContainer) return;
    promisesContainer.innerHTML = '';

    const filtered = promises.filter(vow => {
      return vow.text.toLowerCase().includes(searchQuery.toLowerCase()) || 
             vow.id.toString().includes(searchQuery);
    });

    if (filtered.length === 0) {
      promisesContainer.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 0; color: var(--color-text-muted); font-family: var(--font-serif); font-size: 1.4rem; font-style: italic;">
          No matching vows found... Try typing something else.
        </div>
      `;
      return;
    }

    filtered.forEach(vow => {
      const isRead = readPromises.has(vow.id);
      
      const card = document.createElement('div');
      card.className = `grid-card ${isRead ? 'read' : ''}`;
      card.setAttribute('data-id', vow.id);

      card.innerHTML = `
        <div class="grid-card-top">
          <span class="grid-card-num">#${vow.id.toString().padStart(2, '0')}</span>
          <svg class="read-marker" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </div>
        <p class="grid-card-text">${vow.text}</p>
        <div class="grid-card-bottom">
          <div></div>
          <button class="read-btn">${isRead ? 'Mark Unread' : 'Mark Read'}</button>
        </div>
      `;

      // Event listener for Mark Read / Unread in Grid
      const btn = card.querySelector('.read-btn');
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePromiseRead(vow.id);
      });

      // Clicking card reveals it in the deck above
      card.addEventListener('click', () => {
        currentDeckIndex = vow.id - 1;
        displayDeckPromise(currentDeckIndex);
        
        // Scroll to deck section smoothly
        const deckSection = document.getElementById('deck');
        if (deckSection) {
          deckSection.scrollIntoView({ behavior: 'smooth' });
        }
      });

      promisesContainer.appendChild(card);
    });
  };

  const markPromiseRead = (id) => {
    if (!readPromises.has(id)) {
      readPromises.add(id);
      saveProgress();
      updateGridCardState(id, true);
    }
  };

  const togglePromiseRead = (id) => {
    if (readPromises.has(id)) {
      readPromises.delete(id);
    } else {
      readPromises.add(id);
    }
    saveProgress();
    updateGridCardState(id, readPromises.has(id));
  };

  const updateGridCardState = (id, isRead) => {
    const card = document.querySelector(`.grid-card[data-id="${id}"]`);
    if (card) {
      if (isRead) {
        card.classList.add('read');
        card.querySelector('.read-btn').textContent = 'Mark Unread';
      } else {
        card.classList.remove('read');
        card.querySelector('.read-btn').textContent = 'Mark Read';
      }
    }
  };

  // Search input typing
  if (searchBox) {
    searchBox.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderGrid();
    });
  }


  // --- FLOATING HEARTS GENERATOR ---
  const particlesOverlay = document.getElementById('particles-overlay');
  const sealBtn = document.getElementById('seal-vows-btn');

  const createHeartParticle = () => {
    if (!particlesOverlay) return;

    const heart = document.createElement('div');
    heart.className = 'heart-particle';
    
    // Custom inline SVG heart representation
    heart.innerHTML = `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="#6B1E2F" style="filter: drop-shadow(0 2px 5px rgba(0,0,0,0.1));">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
      </svg>
    `;

    // Random styling properties
    const startX = Math.random() * window.innerWidth;
    const duration = 2.5 + Math.random() * 2; // 2.5s to 4.5s
    const scale = 0.5 + Math.random() * 1.2; // 0.5 to 1.7
    const rotate = Math.random() * 40 - 20; // -20deg to 20deg
    
    // Hearts can be deep red, rose, or gold
    const colors = ['#6B1E2F', '#9B3B52', '#E5A9B4', '#D4AF37', '#FFF0F2'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    heart.querySelector('svg').setAttribute('fill', randomColor);

    heart.style.left = `${startX}px`;
    heart.style.bottom = `-50px`;
    heart.style.animationDuration = `${duration}s`;
    heart.style.transform = `scale(${scale}) rotate(${rotate}deg)`;

    particlesOverlay.appendChild(heart);

    // Clean up particles
    setTimeout(() => {
      heart.remove();
    }, duration * 1000);
  };

  if (sealBtn) {
    sealBtn.addEventListener('click', () => {
      // Create a burst of 50 hearts
      for (let i = 0; i < 50; i++) {
        setTimeout(createHeartParticle, i * 40);
      }
      
      // Alert/Celebrate
      // Visual feedback via dynamic button text
      const originalText = sealBtn.innerHTML;
      sealBtn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
        Vows Sealed in Love!
      `;
      sealBtn.style.backgroundColor = '#D4AF37';
      sealBtn.style.color = '#350A14';
      
      setTimeout(() => {
        sealBtn.innerHTML = originalText;
        sealBtn.style.backgroundColor = '';
        sealBtn.style.color = '';
      }, 3000);
    });
  }


  // --- INITIALIZE APPLICATION ---
  loadProgress();
  updateProgressBar();
  renderGrid();

  // Load first promise text by default
  const vow = promises[0];
  deckNum.textContent = `Promise #${vow.id}`;
  deckText.textContent = vow.text;

});
