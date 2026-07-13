/* ============================================
   AMIR HASHMI — VIDEO REPORTER PORTFOLIO
   Main JavaScript — Data, Rendering & Interactions
   ============================================ */

// ─── VIDEO DATA ───────────────────────────────────
const VIDEOS = [
  {
    id: 1,
    date: "2025-03-02",
    title: "भारतमाला परियोजना से विकास को गति",
    location: "Dhamtari",
    outstation: false,
    segments: {
      kzs: { url: "https://www.youtube.com/watch?v=EWYALqqMlRM", timecode: "00:32-01:03" },
      feature: null,
      pradeshik: { url: "https://www.youtube.com/watch?v=2BEopcorg0c", timecode: "11:44-12:15" }
    }
  },
  {
    id: 2,
    date: "2025-03-04",
    title: "पुलिस-प्रशासन का संयुक्त फ्लैग मार्च",
    location: "Dhamtari",
    outstation: false,
    segments: {
      kzs: null,
      feature: null,
      pradeshik: { url: "https://www.youtube.com/watch?v=wAPkyzyMyEg", timecode: "17:30-18:48" }
    }
  },
  {
    id: 3,
    date: "2025-03-11",
    title: "ठेमली आईलैंड के पर्यटन विकास कार्यों का निरीक्षण",
    location: "Dhamtari",
    outstation: false,
    segments: {
      kzs: { url: "https://www.youtube.com/watch?v=b0ITeZhP9y8", timecode: "00:36-01:00" },
      feature: null,
      pradeshik: { url: "https://www.youtube.com/watch?v=qB3bF_FqBpA", timecode: "12:50-13:14" }
    }
  },
  {
    id: 4,
    date: "2025-03-13",
    title: "अंतर्राज्यीय चोरी गिरोह का पर्दाफाश",
    location: "Dhamtari",
    outstation: false,
    segments: {
      kzs: null,
      feature: null,
      pradeshik: { url: "https://www.youtube.com/watch?v=RWQSUEbC6Mg", timecode: "11:46-13:21" }
    }
  },
  {
    id: 5,
    date: "2025-03-20",
    title: "निवेश को बढ़ावा देने महत्वपूर्ण बैठक",
    location: "Dhamtari",
    outstation: false,
    segments: {
      kzs: { url: "https://www.youtube.com/watch?v=V0BMADL8h1M", timecode: "00:27-00:53" },
      feature: null,
      pradeshik: { url: "https://www.youtube.com/watch?v=V9Yob8mxrRw", timecode: "12:03-12:31" }
    }
  },
  {
    id: 6,
    date: "2025-03-23",
    title: "Mahanadi River Boat Championship / Gangrel",
    location: "Dhamtari",
    outstation: false,
    segments: {
      kzs: null,
      feature: { url: "https://www.youtube.com/watch?v=NmjeCICkWHg", timecode: "01:43" },
      pradeshik: { url: "https://www.youtube.com/watch?v=9hJglU3KcS0", timecode: "11:43-13:26" }
    }
  },
  {
    id: 7,
    date: "2025-04-09",
    title: "डूबान क्षेत्र के बच्चों के लिए शैक्षणिक भ्रमण का आयोजन",
    location: "Dhamtari",
    outstation: false,
    segments: {
      kzs: { url: "https://www.youtube.com/watch?v=W1dWe69B6_8", timecode: "00:38-01:00" },
      feature: null,
      pradeshik: { url: "https://www.youtube.com/watch?v=y_7DqNrSt0I", timecode: "12:15-12:36" }
    }
  },
  {
    id: 8,
    date: "2025-05-03",
    title: "गंगरेल डैम पर जल दुर्घटना मॉक ड्रिल आयोजित",
    location: "Dhamtari",
    outstation: false,
    segments: {
      kzs: { url: "https://www.youtube.com/watch?v=Lvta5MDYg4w", timecode: "01:31-01:57" },
      feature: null,
      pradeshik: { url: "https://www.youtube.com/watch?v=DnmE1ifh020", timecode: "26:05-26:28" }
    }
  },
  {
    id: 9,
    date: "2025-05-06",
    title: "कुकरेल में सुशासन तिहार के तहत समाधान शिविर",
    location: "Dhamtari",
    outstation: false,
    segments: {
      kzs: { url: "https://youtu.be/GZXKJ-qixM8", timecode: "00:06-00:29" },
      feature: null,
      pradeshik: null
    }
  },
  {
    id: 10,
    date: "2025-05-15",
    title: "सचिव नरेंद्र भूषण ने धमतरी में विकास कार्यों का किया निरीक्षण",
    location: "Dhamtari",
    outstation: false,
    segments: {
      kzs: { url: "https://www.youtube.com/watch?v=KX6vbDQQDVU", timecode: "00:06-00:39" },
      feature: null,
      pradeshik: { url: "https://www.youtube.com/watch?v=emgTKwtGgGc", timecode: "11:21-11:54" }
    }
  },
  {
    id: 11,
    date: "2025-05-20",
    title: "धमतरी के 20 युवा हिमाचल युवा उत्सव के लिए रवाना",
    location: "Dhamtari",
    outstation: false,
    segments: {
      kzs: { url: "https://youtu.be/uS9He4B2c7A", timecode: "01:25-01:55" },
      feature: null,
      pradeshik: { url: "https://www.youtube.com/watch?v=rWgfFRZC8fs", timecode: "12:59-13:29" }
    }
  },
  {
    id: 12,
    date: "2025-05-20",
    title: "भखारा में स्मार्ट लाइब्रेरी का विधायक द्वारा शुभारंभ",
    location: "Kurud",
    outstation: false,
    segments: {
      kzs: { url: "https://youtu.be/uS9He4B2c7A", timecode: "00:06-00:32" },
      feature: null,
      pradeshik: { url: "https://www.youtube.com/watch?v=6IlHrjw4X14", timecode: "23:04-23:32" }
    }
  },
  {
    id: 13,
    date: "2025-05-22",
    title: "पीपरछेड़ी में समाधान शिविर / मंत्री टंकराम वर्मा शामिल",
    location: "Dhamtari",
    outstation: false,
    segments: {
      kzs: { url: "https://www.youtube.com/watch?v=2RWSQGDR9VA", timecode: "00:34-00:56" },
      feature: null,
      pradeshik: { url: "https://www.youtube.com/watch?v=kq8cIbFZ0C0", timecode: "24:26-24:48" }
    }
  },
  {
    id: 14,
    date: "2025-05-27",
    title: "धमतरी ट्रेंचिंग ग्राउंड की आग से शहर धुएं की चपेट में",
    location: "Dhamtari",
    outstation: false,
    segments: {
      kzs: { url: "https://youtu.be/Gz7CybNtDhI", timecode: "01:34-02:04" },
      feature: null,
      pradeshik: { url: "https://www.youtube.com/watch?v=yHHtl3pAwxk", timecode: "13:04-13:34" }
    }
  },
  {
    id: 15,
    date: "2025-06-04",
    title: "धमतरी जिला अस्पताल में आधुनिक स्वास्थ्य सुविधाओं का विस्तार",
    location: "Dhamtari",
    outstation: false,
    segments: {
      kzs: { url: "https://www.youtube.com/live/lIQOXfljmJ4", timecode: "01:26-01:48" },
      feature: null,
      pradeshik: { url: "https://www.youtube.com/watch?v=bSYMSH__1F0", timecode: "14:38-15:00" }
    }
  },
  {
    id: 16,
    date: "2025-06-08",
    title: "एकजुटता से खड़ी हुई विकास की नई इबारत / Gadadih",
    location: "Gadadeeh",
    outstation: true,
    segments: {
      kzs: { url: "https://www.youtube.com/watch?v=5-7nw949mOI", timecode: "" },
      feature: { url: "https://www.youtube.com/watch?v=5-7nw949mOI", timecode: "02:45" },
      pradeshik: { url: "https://www.youtube.com/watch?v=pQozF47tquU", timecode: "08:18-11:02" }
    }
  },
  {
    id: 17,
    date: "2025-06-08",
    title: "मुख्यमंत्री Vishnu Deo Sai आज धमतरी",
    location: "Dhamtari",
    outstation: false,
    segments: {
      kzs: { url: "https://youtu.be/5mqOffojHJ0", timecode: "00:08-00:38" },
      feature: null,
      pradeshik: { url: "https://www.youtube.com/watch?v=biqLZhJJnRY", timecode: "21:34-22:04" }
    }
  },
  {
    id: 18,
    date: "2025-06-09",
    title: "धमतरी में 2.60 करोड़ रुपये की गांजा जब्ती",
    location: "Dhamtari",
    outstation: false,
    segments: {
      kzs: { url: "https://youtu.be/jyeyKIKkp_Q", timecode: "00:32-01:00" },
      feature: null,
      pradeshik: { url: "https://www.youtube.com/watch?v=d2mm_JsLAs4", timecode: "24:00-24:28" }
    }
  },
  {
    id: 19,
    date: "2025-06-13",
    title: "धमतरी में ग्रीष्मकालीन खेल प्रशिक्षण शिविर का समापन",
    location: "Dhamtari",
    outstation: false,
    segments: {
      kzs: { url: "https://youtu.be/WYhtjx0i1tI", timecode: "01:57-02:24" },
      feature: null,
      pradeshik: null
    }
  },
  {
    id: 20,
    date: "2025-06-15",
    title: "धमतरी में संगठित चोरी गिरोह का खुलासा, आठ आरोपी गिरफ्तार",
    location: "Dhamtari",
    outstation: false,
    segments: {
      kzs: { url: "https://www.youtube.com/watch?v=6DWwsVj5rug", timecode: "01:29-01:49" },
      feature: null,
      pradeshik: { url: "https://www.youtube.com/watch?v=K9nSOZnvPW4", timecode: "24:41-25:02" }
    }
  },
  {
    id: 21,
    date: "2025-06-18",
    title: "प्रभारी मंत्री टंकराम वर्मा ने प्राकृतिक खेती को बताया",
    location: "Dhamtari",
    outstation: false,
    segments: {
      kzs: { url: "https://youtu.be/osdQzg8dgiA", timecode: "" },
      feature: { url: "https://www.youtube.com/watch?v=osdQzg8dgiA", timecode: "01:22" },
      pradeshik: null
    }
  },
  {
    id: 22,
    date: "2025-06-26",
    title: "धमतरी में कलेक्टर जनदर्शन में विभिन्न समस्याओं पर सुनवाई",
    location: "Dhamtari",
    outstation: false,
    segments: {
      kzs: { url: "https://youtu.be/aGC2ToR6KcU", timecode: "00:50-01:10" },
      feature: null,
      pradeshik: { url: "https://www.youtube.com/watch?v=XMnpsWEiFaQ", timecode: "12:40-13:00" }
    }
  },
  {
    id: 23,
    date: "2025-06-26",
    title: "एनडीपीएस प्रकरणों के लगभग चार क्विंटल मादक पदार्थ नष्ट",
    location: "Dhamtari",
    outstation: false,
    segments: {
      kzs: { url: "https://youtu.be/3miuZ_zAuGQ", timecode: "00:51-01:11" },
      feature: null,
      pradeshik: null
    }
  },
  {
    id: 24,
    date: "2025-07-10",
    title: "परसतराई गांव में जल संरक्षण से बढ़ा भूजल स्तर",
    location: "Dhamtari",
    outstation: false,
    segments: {
      kzs: { url: "https://youtu.be/v0OgbF_DcoY", timecode: "01:26-01:58" },
      feature: { url: "https://www.youtube.com/watch?v=zFfASkQFK5A", timecode: "02:27" },
      pradeshik: null
    }
  }
];

// Featured story IDs (displayed in the featured grid)
const FEATURED_IDS = [6, 8, 16, 17, 20, 24];
// Hero story ID
const HERO_ID = 10;

// ─── UTILITY FUNCTIONS ───────────────────────────
/**
 * Extract YouTube video ID from various URL formats
 */
function getYouTubeId(url) {
  if (!url) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/live\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

/**
 * Get YouTube thumbnail URL with fallback
 */
function getThumbnailUrl(videoId) {
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}

function getMaxResThumbnailUrl(videoId) {
  return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
}

/**
 * Get the primary YouTube URL for a video entry
 */
function getPrimaryUrl(video) {
  if (video.segments.kzs) return video.segments.kzs.url;
  if (video.segments.feature) return video.segments.feature.url;
  if (video.segments.pradeshik) return video.segments.pradeshik.url;
  return '#';
}

/**
 * Get the primary video ID for thumbnail
 */
function getPrimaryVideoId(video) {
  return getYouTubeId(getPrimaryUrl(video));
}

/**
 * Format date string to display format
 */
function formatDate(dateStr) {
  const date = new Date(dateStr);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

/**
 * Get year from date string
 */
function getYear(dateStr) {
  return new Date(dateStr).getFullYear();
}

/**
 * Build segment tags HTML
 */
function buildTagsHtml(video) {
  let html = '';
  if (video.segments.kzs) html += '<span class="tag tag-kzs">Khabre Zilo Se</span>';
  if (video.segments.feature) html += '<span class="tag tag-feature">Feature News</span>';
  if (video.segments.pradeshik) html += '<span class="tag tag-pradeshik">Pradeshik News</span>';
  if (video.outstation) html += '<span class="tag tag-outstation">Outstation</span>';
  return html;
}

// ─── RENDERING FUNCTIONS ─────────────────────────

/**
 * Render the hero section content
 */
function renderHero() {
  const video = VIDEOS.find(v => v.id === HERO_ID);
  if (!video) return;

  const videoId = getPrimaryVideoId(video);
  const heroEl = document.getElementById('hero');

  // Set background image
  const heroBgImg = heroEl.querySelector('.hero-bg img');
  if (heroBgImg && videoId) {
    heroBgImg.src = getMaxResThumbnailUrl(videoId);
    heroBgImg.onerror = function() { this.src = getThumbnailUrl(videoId); };
    heroBgImg.onload = function() {
      // YouTube returns a 120x90 gray image for missing maxresdefault instead of 404
      if (this.naturalWidth <= 120 && this.src.includes('maxresdefault')) {
        this.src = getThumbnailUrl(videoId);
      }
    };
    heroBgImg.alt = video.title;
  }

  // Set featured story details
  const featuredTitle = heroEl.querySelector('.hero-featured-title');
  if (featuredTitle) featuredTitle.textContent = video.title;

  const featuredDate = heroEl.querySelector('.hero-featured-date');
  if (featuredDate) featuredDate.textContent = formatDate(video.date);

  const featuredLocation = heroEl.querySelector('.hero-featured-location');
  if (featuredLocation) featuredLocation.textContent = `📍 ${video.location}`;

  // Watch button
  const watchBtn = heroEl.querySelector('.hero-watch-btn');
  if (watchBtn) {
    watchBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(video);
    });
  }
}

/**
 * Render featured stories grid
 */
function renderFeaturedGrid() {
  const grid = document.getElementById('featured-grid');
  if (!grid) return;

  const featuredVideos = FEATURED_IDS.map(id => VIDEOS.find(v => v.id === id)).filter(Boolean);

  grid.innerHTML = featuredVideos.map(video => {
    const videoId = getPrimaryVideoId(video);
    return `
      <article class="video-card" data-video-id="${video.id}" id="video-card-${video.id}">
        <div class="video-card-thumb">
          <img src="${getThumbnailUrl(videoId)}" alt="${video.title}" loading="lazy"
               onerror="this.src='https://img.youtube.com/vi/${videoId}/default.jpg'">
          <div class="video-card-play"></div>
        </div>
        <div class="video-card-body">
          <div class="video-card-tags">${buildTagsHtml(video)}</div>
          <h3 class="video-card-title">${video.title}</h3>
          <div class="video-card-meta">
            <span><span class="icon">📅</span> ${formatDate(video.date)}</span>
            <span><span class="icon">📍</span> ${video.location}</span>
          </div>
        </div>
      </article>
    `;
  }).join('');

  // Add click handlers
  grid.querySelectorAll('.video-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = parseInt(card.dataset.videoId);
      const video = VIDEOS.find(v => v.id === id);
      if (video) openModal(video);
    });
  });
}

/**
 * Render chronological archive
 */
function renderArchive() {
  const archiveEl = document.getElementById('archive-list');
  if (!archiveEl) return;

  // Group by year, sorted newest first
  const sorted = [...VIDEOS].sort((a, b) => new Date(b.date) - new Date(a.date));
  const grouped = {};

  sorted.forEach(video => {
    const year = getYear(video.date);
    if (!grouped[year]) grouped[year] = [];
    grouped[year].push(video);
  });

  const years = Object.keys(grouped).sort((a, b) => b - a);

  archiveEl.innerHTML = years.map(year => `
    <div class="archive-year">
      <div class="year-header">
        <h3 class="year-label">${year}</h3>
        <div class="year-line"></div>
        <span class="year-count">${grouped[year].length} reports</span>
      </div>
      <div class="archive-list reveal-stagger">
        ${grouped[year].map(video => {
          const videoId = getPrimaryVideoId(video);
          const primaryUrl = getPrimaryUrl(video);
          return `
            <article class="archive-card" data-video-id="${video.id}" id="archive-card-${video.id}">
              <div class="archive-card-thumb">
                <img src="${getThumbnailUrl(videoId)}" alt="${video.title}" loading="lazy"
                     onerror="this.src='https://img.youtube.com/vi/${videoId}/default.jpg'">
                <div class="archive-card-play"></div>
              </div>
              <div class="archive-card-info">
                <h4 class="archive-card-title">${video.title}</h4>
                <div class="archive-card-detail">
                  <span>📅 ${formatDate(video.date)}</span>
                  <span>📍 ${video.location}</span>
                  ${buildTagsHtml(video)}
                </div>
              </div>
              <div class="archive-card-actions">
                <a href="${primaryUrl}" target="_blank" rel="noopener noreferrer"
                   class="archive-card-link" title="Open on YouTube"
                   onclick="event.stopPropagation()">
                  ↗
                </a>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    </div>
  `).join('');

  // Add click handlers
  archiveEl.querySelectorAll('.archive-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = parseInt(card.dataset.videoId);
      const video = VIDEOS.find(v => v.id === id);
      if (video) openModal(video);
    });
  });
}

// ─── VIDEO MODAL ─────────────────────────────────
const modal = {
  overlay: null,
  iframe: null,
  title: null,
  meta: null,
  segmentLinks: null,
  init() {
    this.overlay = document.getElementById('video-modal');
    this.iframe = document.getElementById('modal-iframe');
    this.title = document.getElementById('modal-title');
    this.meta = document.getElementById('modal-meta');
    this.segmentLinks = document.getElementById('modal-segments');

    // Close handlers
    const closeBtn = document.getElementById('modal-close');
    if (closeBtn) closeBtn.addEventListener('click', () => this.close());

    this.overlay?.addEventListener('click', (e) => {
      if (e.target === this.overlay) this.close();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.overlay?.classList.contains('active')) {
        this.close();
      }
    });
  }
};

function openModal(video) {
  if (!modal.overlay) return;

  const videoId = getPrimaryVideoId(video);
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;

  modal.iframe.src = embedUrl;
  modal.title.textContent = video.title;
  modal.meta.innerHTML = `
    <span>📅 ${formatDate(video.date)}</span>
    <span>📍 ${video.location}</span>
  `;

  // Build segment links
  let segmentHtml = '';
  if (video.segments.kzs) {
    const tc = video.segments.kzs.timecode ? ` (${video.segments.kzs.timecode})` : '';
    segmentHtml += `<a href="${video.segments.kzs.url}" target="_blank" rel="noopener noreferrer" class="modal-segment-link">
      <span class="tag tag-kzs" style="margin:0;padding:2px 6px">KZS</span> Khabre Zilo Se${tc} ↗</a>`;
  }
  if (video.segments.feature) {
    const tc = video.segments.feature.timecode ? ` (${video.segments.feature.timecode})` : '';
    segmentHtml += `<a href="${video.segments.feature.url}" target="_blank" rel="noopener noreferrer" class="modal-segment-link">
      <span class="tag tag-feature" style="margin:0;padding:2px 6px">FN</span> Feature News${tc} ↗</a>`;
  }
  if (video.segments.pradeshik) {
    const tc = video.segments.pradeshik.timecode ? ` (${video.segments.pradeshik.timecode})` : '';
    segmentHtml += `<a href="${video.segments.pradeshik.url}" target="_blank" rel="noopener noreferrer" class="modal-segment-link">
      <span class="tag tag-pradeshik" style="margin:0;padding:2px 6px">PN</span> Pradeshik News${tc} ↗</a>`;
  }
  modal.segmentLinks.innerHTML = segmentHtml;

  modal.overlay.classList.add('active');
  document.body.classList.add('modal-open');
}

function closeModal() {
  modal.close();
}

modal.close = function() {
  this.overlay.classList.remove('active');
  document.body.classList.remove('modal-open');
  // Stop video
  setTimeout(() => { this.iframe.src = ''; }, 300);
};

// ─── NAVBAR ──────────────────────────────────────
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('nav-hamburger');
  const mobileNav = document.getElementById('nav-mobile');
  let lastScroll = 0;
  let ticking = false;

  // Smart hide/show on scroll
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const currentScroll = window.scrollY;

        // Add scrolled class for glass effect
        if (currentScroll > 50) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }

        // Hide/show navbar
        if (currentScroll > lastScroll && currentScroll > 200) {
          navbar.classList.add('hidden');
        } else {
          navbar.classList.remove('hidden');
        }

        lastScroll = currentScroll;
        ticking = false;
      });
      ticking = true;
    }
  });

  // Hamburger toggle
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileNav.classList.toggle('open');
      document.body.classList.toggle('modal-open');
    });

    // Close mobile nav on link click
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('open');
        document.body.classList.remove('modal-open');
      });
    });
  }
}

// ─── SCROLL ANIMATIONS ──────────────────────────
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => {
    observer.observe(el);
  });
}

// ─── STATS COUNTER ANIMATION ────────────────────
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        animateCounter(el, 0, target, 1500, suffix);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => observer.observe(el));
}

function animateCounter(el, start, end, duration, suffix) {
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(start + (end - start) * eased);

    el.textContent = current + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

// ─── SMOOTH SCROLL ──────────────────────────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// ─── INITIALIZE ─────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderHero();
  renderFeaturedGrid();
  renderArchive();
  modal.init();
  initNavbar();
  initScrollAnimations();
  initStatsCounter();
  initSmoothScroll();
});
