// ==========================================
// 1. Seeded Random Engine (Mulberry32 LCG)
// ==========================================
function seedRandom(seedStr) {
  let h = 0;
  for (let i = 0; i < seedStr.length; i++) {
    h = Math.imul(31, h) + seedStr.charCodeAt(i) | 0;
  }
  return function() {
    let t = h += 0x6D2B79F5;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Get deterministic range helper [min, max]
function getRandRange(randFn, min, max) {
  return Math.floor(randFn() * (max - min + 1)) + min;
}

// Get random array element helper
function getRandItem(randFn, arr) {
  return arr[Math.floor(randFn() * arr.length)];
}

// ==========================================
// 2. Constants & Data
// ==========================================
const ZODIAC_INFO = {
  aries: { name: '牡羊座', english: 'Aries • 3.21 - 4.19', symbol: '♈' },
  taurus: { name: '金牛座', english: 'Taurus • 4.20 - 5.20', symbol: '♉' },
  gemini: { name: '雙子座', english: 'Gemini • 5.21 - 6.21', symbol: '♊' },
  cancer: { name: '巨蟹座', english: 'Cancer • 6.22 - 7.22', symbol: '♋' },
  leo: { name: '獅子座', english: 'Leo • 7.23 - 8.22', symbol: '♌' },
  virgo: { name: '處女座', english: 'Virgo • 8.23 - 9.22', symbol: '♍' },
  libra: { name: '天秤座', english: 'Libra • 9.23 - 10.23', symbol: '♎' },
  scorpio: { name: '天蠍座', english: 'Scorpio • 10.24 - 11.22', symbol: '♏' },
  sagittarius: { name: '射手座', english: 'Sagittarius • 11.23 - 12.21', symbol: '♐' },
  capricorn: { name: '摩羯座', english: 'Capricorn • 12.22 - 1.19', symbol: '♑' },
  aquarius: { name: '水瓶座', english: 'Aquarius • 1.20 - 2.18', symbol: '♒' },
  pisces: { name: '雙魚座', english: 'Pisces • 2.19 - 3.20', symbol: '♓' }
};

const LUCKY_COLORS = [
  { name: '珍珠白', hex: '#f0ede6' },
  { name: '暗金黃', hex: '#d4af37' },
  { name: '深海藍', hex: '#0f52ba' },
  { name: '森林綠', hex: '#228b22' },
  { name: '薰衣草紫', hex: '#e6e6fa' },
  { name: '珊瑚粉', hex: '#ff7f50' },
  { name: '翡翠綠', hex: '#50c878' },
  { name: '銀灰色', hex: '#c0c0c0' },
  { name: '向日葵黃', hex: '#ffd700' },
  { name: '極光青', hex: '#00e5ff' },
  { name: '玫瑰金', hex: '#b76e79' },
  { name: '勃艮第紅', hex: '#800020' },
  { name: '巧克力棕', hex: '#7b3f00' }
];

// Tarot Cards database
const TAROT_CARDS = [
  { name: '愚者', symbol: '🔮', advice: '保持開放與好奇心，踏上新的旅程。這是一個不設限的起點。' },
  { name: '魔術師', symbol: '🪄', advice: '您擁有所有必要的工具與才華，今日是將計畫付諸實行的完美時刻。' },
  { name: '女祭司', symbol: '🌙', advice: '相信直覺，多花時間沉澱自己。不要急於做決定，答案已在心中。' },
  { name: '皇后', symbol: '👑', advice: '今日充滿豐盛與創造力。適合接近大自然、進行創作或關懷身邊的人。' },
  { name: '皇帝', symbol: '⚔️', advice: '是時候展現領導力與紀律了。建立清晰的界線，有條理地安排生活。' },
  { name: '教皇', symbol: '🔔', advice: '適合向長輩、導師學習，或尋求傳統價值的指引。利於求知與反思。' },
  { name: '戀人', symbol: '💖', advice: '今日充滿人際的和諧。重視合作，做出出於愛與認同的良善抉擇。' },
  { name: '戰車', symbol: '🛡️', advice: '保持意志力，勇往直前。克服困難與雜音，您能精準掌控方向。' },
  { name: '力量', symbol: '🦁', advice: '溫柔能克剛，內在的勇氣與耐心比強硬更有用。學會與負面情緒共處。' },
  { name: '隱士', symbol: '🕯️', advice: '給自己一點獨處的時光。暫時遠離塵囂，探索靈魂深處的需求。' },
  { name: '命運之輪', symbol: '☸️', advice: '欣然接受變化。命運齒輪正在轉動，舊的循環即將結束，新契機悄然而至。' },
  { name: '正義', symbol: '⚖️', advice: '行事力求公平與平衡。今日適合梳理契約、做出客觀的評判，誠實以對。' },
  { name: '吊人', symbol: '⏳', advice: '換個角度看世界。暫時的停滯並非壞事，沉著等待最合適的出擊時機。' },
  { name: '節制', symbol: '🍶', advice: '今日適合協調與平衡。尋找身心靈的融洽，保持溫和與穩定的節奏。' },
  { name: '星星', symbol: '⭐', advice: '充滿希望與治癒的能量。前方的道路清晰明亮，堅持你的夢想。' },
  { name: '月亮', symbol: '🌙', advice: '正視心中的不安與恐懼。不要被表面的幻象迷惑，靜待迷霧散去。' },
  { name: '太陽', symbol: '☀️', advice: '今日充滿朝氣、喜悅與成功！您散發出正能量，將照亮周圍的所有人。' },
  { name: '世界', symbol: '🌍', advice: '一個循環的圓滿達成。感到平靜與完整，準備迎向更高層次的旅程。' }
];

// Horoscope Template Phrases for Generating Rich Texts
const ADVICE_TEMPLATES = {
  overall: [
    [
      "今日星象顯示您的能量場偏向內斂，適合重整旗鼓。宇宙建議您暫緩手頭的繁瑣雜務，將重心放回自我規劃與深層沉澱上。",
      "今天星光熠熠，帶來豐沛的開創能量！您散發出自信的光芒，極具個人魅力，非常適合執行大膽的計畫或開展新事物。",
      "星盤中呈現微妙的靜止軌道，代表今天適合以不變應萬變。維持平穩的心態，多觀察、少衝動，宇宙會在暗中給您助力。",
      "今日木星的能量注入您的主宮位，為您注入強烈的樂觀心態與貴人運勢。敞開胸懷接受突如其來的邀約，會收穫驚喜。"
    ],
    [
      "在與他人溝通時，多一分傾聽將能化解許多不必要的摩擦。特別是在午后時段，保持溫和語氣是關鍵。",
      "直覺非常敏銳的今天，遇到選擇時不妨相信第一直覺，不要被過度的理性分析耽誤了最好的時機。",
      "今日適合清理個人空間，不管是辦公桌還是心靈的雜亂，斷捨離能為即將到來的新運勢挪出足夠的空間。",
      "有時候適度的示弱反而是轉機。試著向信賴的夥伴分擔壓力，你會發現身邊其實環繞著滿滿的溫柔支援。"
    ],
    [
      "晚間是自我修復的黃金期，喝杯溫茶、聆聽靜心音樂或做個簡單的伸展，有助於重新校準能量。",
      "今日幸運方向為偏東方，若需要外出商談或散心，不妨往這個方向走走，會為您帶來幸運與好靈感。",
      "多注意睡眠品質，充足的休息是將今日運勢能量完美轉化為明日動力的關鍵底氣。",
      "睡前給自己五分鐘靜坐，寫下今日三件感恩的小事，這會強化您的幸運磁場，迎來明天的豐盛。"
    ]
  ],
  love: [
    [
      "感情方面，今日的月亮能量帶來溫柔的契合。單身者可能在工作場合或學習環境中感受到微妙的心動；",
      "今日的火星位置讓您的情感關係張力十足。有伴侶的人需要克制脾氣，避免因瑣碎小事引發無謂的爭執；",
      "感情運勢呈現水波般的平靜。今日適合與伴侶一起做頓簡單的晚飯，共享平淡中的深沉幸福；",
      "金星投射出浪漫的陰影，讓單身的您充滿吸引力。適合在社交媒體上展現自己的亮點，或大膽跨出舒適圈去聯絡心儀對象；"
    ],
    [
      "以細緻的關懷代替說教，會讓對方感受到您的體貼與真心。",
      "真誠的讚美是拉近距離的最佳橋樑，不要吝嗇表達您的愛意。",
      "記得保持獨立空間，適度的距離感反而能讓雙方的熱情更加持久。",
      "在談話中透露自己的脆弱面，有時能成為雙方建立深層信任關係的關鍵。"
    ]
  ],
  work: [
    [
      "事業學業上專注力驚人，複雜的事務今日處理起來游刃有餘，非常適合攻克長期拖延的難關。",
      "今日職場或學校的環境有些許變動的預兆，保持彈性與沉穩的心態是您的最大優勢。",
      "今天思維非常活躍，點子源源不絕，適合參與腦力激盪、策劃新案子或進行重要的演講簡報。",
      "工作上可能面臨意見分歧，此時不宜強出頭。多採取中立立場、退後一步客觀分析，能幫您免去許多麻煩。"
    ],
    [
      "注意細節的校對，尤其在書面報告或郵件發送前多看兩眼，能避免低級失誤。",
      "別忘了多和跨部門或不同背景的朋友交流，意想不到的跨界合作火花正在醖釀。",
      "行事要有主次之分，先把最重要的事做完，不要被突發性的瑣碎打亂了節奏。",
      "做好筆記與文檔管理，今日的紀錄在未來可能成為支持您的重要依據。"
    ]
  ],
  money: [
    [
      "財運平穩，適合為自己做一份長期的預算規劃。被動收入的佈局可在此時靜靜地開始規劃。",
      "星象暗示有意外的小財運，可能是一筆發票中獎，或者是親友的請客，讓您感到心情愉悅。",
      "今日財富磁場偏向保守，不宜聽信小道消息進行高風險投資。守成即是賺錢，捂緊錢包為佳。",
      "消費慾望偏高的今天，容易被社交軟體上的推銷打動。建議在結帳前先將物品放入購物車放置24小時。"
    ],
    [
      "理性消費能為您省下一筆可觀的資金，未來將有用武之地。",
      "若有投資打算，多研究基礎數據，避開隨波逐流的投機行為。",
      "今天可以適度犒賞自己，但要以不影響大局預算為前提。",
      "清理不必要的訂閱服務，能幫您梳理出更清爽的財務流向。"
    ]
  ]
};

// ==========================================
// 3. Starfield Particle System
// ==========================================
class Starfield {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.stars = [];
    this.maxStars = 120;
    this.animationFrameId = null;

    this.init();
    this.animate();

    window.addEventListener('resize', () => this.resize());
  }

  init() {
    this.resize();
    this.stars = [];
    for (let i = 0; i < this.maxStars; i++) {
      this.stars.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        radius: Math.random() * 1.5,
        alpha: Math.random(),
        speed: (Math.random() * 0.05) + 0.02,
        growing: Math.random() > 0.5
      });
    }
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    this.stars.forEach(star => {
      // Glow pulse logic
      if (star.growing) {
        star.alpha += star.speed * 0.2;
        if (star.alpha >= 1) star.growing = false;
      } else {
        star.alpha -= star.speed * 0.2;
        if (star.alpha <= 0.1) star.growing = true;
      }

      this.ctx.beginPath();
      this.ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
      this.ctx.shadowBlur = star.radius * 4;
      this.ctx.shadowColor = 'rgba(226, 183, 85, 0.4)';
      this.ctx.fill();
      this.ctx.shadowBlur = 0; // reset
    });

    this.animationFrameId = requestAnimationFrame(() => this.animate());
  }
}

// ==========================================
// 4. Main Horoscope Engine
// ==========================================
class HoroscopeApp {
  constructor() {
    this.selectedSign = null;
    this.selectedDay = 'today'; // yesterday, today, tomorrow, or YYYY-MM-DD
    this.customDate = '';

    // DOM Elements
    this.zodiacGrid = document.getElementById('zodiacGrid');
    this.welcomeBanner = document.getElementById('welcomeBanner');
    this.dashboard = document.getElementById('dashboard');
    
    // Result elements
    this.currentSignIcon = document.getElementById('currentSignIcon');
    this.currentSignName = document.getElementById('currentSignName');
    this.currentSignEnglish = document.getElementById('currentSignEnglish');
    
    // Scores
    this.scoreOverallText = document.getElementById('scoreOverallText');
    this.scoreOverallBar = document.getElementById('scoreOverallBar');
    this.scoreLoveText = document.getElementById('scoreLoveText');
    this.scoreLoveBar = document.getElementById('scoreLoveBar');
    this.scoreWorkText = document.getElementById('scoreWorkText');
    this.scoreWorkBar = document.getElementById('scoreWorkBar');
    this.scoreMoneyText = document.getElementById('scoreMoneyText');
    this.scoreMoneyBar = document.getElementById('scoreMoneyBar');

    // Advice & Lucky Items
    this.horoscopeAdviceText = document.getElementById('horoscopeAdviceText');
    this.luckyNumberText = document.getElementById('luckyNumberText');
    this.luckyColorText = document.getElementById('luckyColorText');
    this.luckyColorDot = document.getElementById('luckyColorDot');
    this.compatibleSignText = document.getElementById('compatibleSignText');

    // Tarot Card
    this.tarotCardContainer = document.getElementById('tarotCardContainer');
    this.tarotCard = document.getElementById('tarotCard');
    this.tarotSymbol = document.getElementById('tarotSymbol');
    this.tarotCardName = document.getElementById('tarotCardName');
    this.tarotCardAdvice = document.getElementById('tarotCardAdvice');
    this.resetTarotBtn = document.getElementById('resetTarotBtn');
    this.tarotPromptText = document.getElementById('tarotPromptText');

    // Date Switchers
    this.dateSelector = document.getElementById('dateSelector');
    this.customDateInput = document.getElementById('customDateInput');

    this.init();
  }

  init() {
    // 1. Initialize custom date input limit (e.g. within 2026)
    const todayStr = this.getFormattedDate(new Date());
    this.customDateInput.value = todayStr;

    // 2. Add event listeners to zodiac sign cards
    const cards = this.zodiacGrid.querySelectorAll('.zodiac-card');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        // Toggle active status
        cards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        
        this.selectedSign = card.dataset.sign;
        this.renderHoroscope();
      });
    });

    // 3. Add date switcher event listeners
    const dateButtons = this.dateSelector.querySelectorAll('.date-btn');
    dateButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        dateButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.selectedDay = btn.dataset.day;
        this.customDateInput.value = this.getDateBySelection(this.selectedDay);
        this.renderHoroscope();
      });
    });

    // 4. Custom date input picker event
    this.customDateInput.addEventListener('change', (e) => {
      // Deactivate fast switcher buttons
      dateButtons.forEach(b => b.classList.remove('active'));
      this.selectedDay = e.target.value;
      this.renderHoroscope();
    });

    // 5. Tarot Card Click event
    this.tarotCardContainer.addEventListener('click', () => {
      if (!this.tarotCard.classList.contains('flipped')) {
        this.drawTarotCard();
      }
    });

    // 6. Reset Tarot
    this.resetTarotBtn.addEventListener('click', () => {
      this.resetTarotCard();
    });

    // 7. Sync Tarot with session state if already drawn today
    this.restoreTarotState();
  }

  // Get date string (YYYY-MM-DD) based on day type
  getDateBySelection(dayType) {
    const d = new Date();
    if (dayType === 'yesterday') {
      d.setDate(d.getDate() - 1);
    } else if (dayType === 'tomorrow') {
      d.setDate(d.getDate() + 1);
    }
    return this.getFormattedDate(d);
  }

  // Format date helper
  getFormattedDate(dateObj) {
    const yyyy = dateObj.getFullYear();
    const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
    const dd = String(dateObj.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  // MAIN RENDER FUNCTION
  renderHoroscope() {
    if (!this.selectedSign) return;

    // Show Dashboard, Hide Welcome Banner
    this.welcomeBanner.style.display = 'none';
    this.dashboard.classList.add('visible');

    // Smooth scroll to dashboard on small viewports
    if (window.innerWidth <= 900) {
      this.dashboard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Determine target date string
    let dateStr = this.selectedDay;
    if (['today', 'yesterday', 'tomorrow'].includes(this.selectedDay)) {
      dateStr = this.getDateBySelection(this.selectedDay);
    }

    // Generate Seed based on dateStr and selectedSign
    const seedStr = `${dateStr}-${this.selectedSign}`;
    const rng = seedRandom(seedStr);

    const signData = ZODIAC_INFO[this.selectedSign];

    // Populate Sign Header
    this.currentSignIcon.textContent = signData.symbol;
    this.currentSignName.textContent = signData.name;
    this.currentSignEnglish.textContent = signData.english;

    // Generate Scores (Deterministic 60% to 98% for premium experience, no one likes a 1-star day!)
    const scoreOverall = getRandRange(rng, 65, 98);
    const scoreLove = getRandRange(rng, 60, 98);
    const scoreWork = getRandRange(rng, 60, 98);
    const scoreMoney = getRandRange(rng, 60, 98);

    // Render Scores
    this.animateScore(this.scoreOverallText, this.scoreOverallBar, scoreOverall);
    this.animateScore(this.scoreLoveText, this.scoreLoveBar, scoreLove);
    this.animateScore(this.scoreWorkText, this.scoreWorkBar, scoreWork);
    this.animateScore(this.scoreMoneyText, this.scoreMoneyBar, scoreMoney);

    // Generate Advice text (mix matches from templates)
    const oPart1 = getRandItem(rng, ADVICE_TEMPLATES.overall[0]);
    const oPart2 = getRandItem(rng, ADVICE_TEMPLATES.overall[1]);
    const oPart3 = getRandItem(rng, ADVICE_TEMPLATES.overall[2]);
    const lPart1 = getRandItem(rng, ADVICE_TEMPLATES.love[0]);
    const lPart2 = getRandItem(rng, ADVICE_TEMPLATES.love[1]);
    const wPart1 = getRandItem(rng, ADVICE_TEMPLATES.work[0]);
    const wPart2 = getRandItem(rng, ADVICE_TEMPLATES.work[1]);
    const mPart1 = getRandItem(rng, ADVICE_TEMPLATES.money[0]);
    const mPart2 = getRandItem(rng, ADVICE_TEMPLATES.money[1]);

    // Create a beautifully integrated paragraph of advice
    const fullAdvice = `${oPart1} ${oPart2} ${oPart3}<br><br>💡 <b>愛情指引：</b>${lPart1}${lPart2}<br><br>💼 <b>事業與學業：</b>${wPart1}${wPart2}<br><br>🪙 <b>財務與消費：</b>${mPart1}${mPart2}`;
    
    this.horoscopeAdviceText.innerHTML = fullAdvice;

    // Generate Lucky elements
    const luckyNumber = getRandRange(rng, 0, 9);
    const luckyColor = getRandItem(rng, LUCKY_COLORS);
    
    // Choose compatible sign (excluding itself)
    const allSigns = Object.keys(ZODIAC_INFO);
    const availableSigns = allSigns.filter(s => s !== this.selectedSign);
    const compatibleSignKey = getRandItem(rng, availableSigns);
    const compatibleSignName = ZODIAC_INFO[compatibleSignKey].name;

    // Render Lucky Elements
    this.luckyNumberText.textContent = luckyNumber;
    this.luckyColorText.textContent = luckyColor.name;
    this.luckyColorDot.style.backgroundColor = luckyColor.hex;
    this.compatibleSignText.textContent = compatibleSignName;
  }

  animateScore(textEl, barEl, scoreValue) {
    textEl.textContent = (scoreValue / 20).toFixed(1); // convert to a 5-star standard e.g. 4.3
    // Set width with custom animation
    barEl.style.width = '0%';
    setTimeout(() => {
      barEl.style.width = `${scoreValue}%`;
    }, 50);
  }

  // ==========================================
  // Interactive Tarot System
  // ==========================================
  drawTarotCard() {
    this.tarotCard.classList.add('flipped');
    this.tarotPromptText.textContent = '今日靈魂低語 ✧';
    
    // Draw card deterministically based on date (so it doesn't change on refresh per day unless they hit reset)
    const todayStr = this.getFormattedDate(new Date());
    const sessionKey = `tarot_drawn_${todayStr}`;
    
    let cardIndex;
    let savedCard = sessionStorage.getItem(sessionKey);

    if (savedCard !== null) {
      cardIndex = parseInt(savedCard, 10);
    } else {
      // Pick random card using Date seed
      const rng = seedRandom(`${todayStr}-tarot-draw`);
      cardIndex = getRandRange(rng, 0, TAROT_CARDS.length - 1);
      sessionStorage.setItem(sessionKey, cardIndex);
    }

    const card = TAROT_CARDS[cardIndex];
    this.tarotSymbol.textContent = card.symbol;
    this.tarotCardName.textContent = card.name;
    this.tarotCardAdvice.textContent = card.advice;

    setTimeout(() => {
      this.resetTarotBtn.classList.add('visible');
    }, 600);
  }

  resetTarotCard() {
    this.tarotCard.classList.remove('flipped');
    this.resetTarotBtn.classList.remove('visible');
    this.tarotPromptText.textContent = '點擊下方卡片，抽取您的今日心靈指引';

    // Clear session storage so they can pick a new random one if they click "reset"
    const todayStr = this.getFormattedDate(new Date());
    sessionStorage.removeItem(`tarot_drawn_${todayStr}`);
  }

  restoreTarotState() {
    const todayStr = this.getFormattedDate(new Date());
    const sessionKey = `tarot_drawn_${todayStr}`;
    const savedCard = sessionStorage.getItem(sessionKey);
    
    if (savedCard !== null) {
      const cardIndex = parseInt(savedCard, 10);
      const card = TAROT_CARDS[cardIndex];
      this.tarotSymbol.textContent = card.symbol;
      this.tarotCardName.textContent = card.name;
      this.tarotCardAdvice.textContent = card.advice;
      
      this.tarotCard.classList.add('flipped');
      this.tarotPromptText.textContent = '今日靈魂低語 ✧';
      this.resetTarotBtn.classList.add('visible');
    }
  }
}

// Initialize components when DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
  new Starfield('starfield');
  new HoroscopeApp();
});
