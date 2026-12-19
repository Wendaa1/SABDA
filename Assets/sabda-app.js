(function () {
  'use strict';

  /* Safe storage wrapper so restricted file:// origins fall back cleanly to RAM */
  const memoryStorage = {};
  function loadState(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_e) {
      return memoryStorage[key] || fallback;
    }
  }
  function saveState(key, value) {
    memoryStorage[key] = value;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (_e) { /* Ignore in restricted file:// contexts */ }
  }

  const STORAGE_KEY = 'sabda_batannyuh_state_v2';
  const THEME_KEY = 'sabda_theme_v2';

  const INITIAL_STATE = {
    metrics: {
      participationCount: 18,
      totalKg: 428,
      woodKg: 146,
      compostKg: 112
    },
    activeCitizenId: 'BTN-01',
    citizens: {
      'BTN-01': {
        id: 'BTN-01',
        name: 'Ni Wayan Sari',
        banjar: 'Banjar Dinas Batannyuh Kelod',
        role: 'Warga Non-TPS 3R -> Transisi Teba Modern',
        reason: 'Sebelumnya mengandalkan teba tradisional terbuka di pekarangan. Kini beralih ke Teba Modern tanpa iuran baru karena hasil komposnya langsung menyuburkan kebun rumah dan bisa ditukar media tanam.',
        tebaStatus: 'Transisi Aktif (Panen Ke-2)',
        schedule: 'Pendampingan Kader Pemuda Banjar',
        saldoRp: 46500,
        logs: [
          { date: '14 Des 2026', type: 'anorganik', desc: 'Botol Plastik PET Bersih (Bank Sampah)', weight: '4.5 kg', value: '+Rp12.600' },
          { date: '10 Des 2026', type: 'teba', desc: 'Panen Kompos Matang Teba (Tukar Kebun & Warga)', weight: '12 kg', value: '+Rp24.000' },
          { date: '04 Des 2026', type: 'anorganik', desc: 'Kardus & Kertas Kering (Bank Sampah)', weight: '5.5 kg', value: '+Rp9.900' }
        ]
      },
      'BTN-02': {
        id: 'BTN-02',
        name: 'I Made Agus Darma',
        banjar: 'Banjar Dinas Batannyuh Kaja',
        role: 'Perajin Ukir Kayu (Pemasok Divisi Kayu)',
        reason: 'Limbah serbuk dan potongan kayu yang dulu menumpuk atau berisiko dibakar kini rutin dijemput pemuda Divisi Kayu Bank Sampah untuk diolah manual menjadi media tanam, briket, dan dupa.',
        tebaStatus: 'Teba Terpasang',
        schedule: 'Penjemputan Pemuda Divisi Kayu',
        saldoRp: 68400,
        logs: [
          { date: '15 Des 2026', type: 'kayu', desc: 'Serbuk & Potongan Kayu Cempaka ke Divisi Kayu', weight: '32 kg', value: '+Rp38.400' },
          { date: '08 Des 2026', type: 'kayu', desc: 'Sisa Potongan Kayu Relief (Bahan Briket)', weight: '25 kg', value: '+Rp30.000' }
        ]
      },
      'BTN-03': {
        id: 'BTN-03',
        name: 'Ni Luh Putu Ariani',
        banjar: 'Banjar Dinas Umadiwang Kangin',
        role: 'Kader Teba Modern & Pengolah Pekarangan',
        reason: 'Mengolah sisa dapur dan sarana upakara rumah tangga menjadi kompos dan eco-enzyme bersama warga sekitar, membuktikan insentif penukaran kompos mampu mengubah kebiasaan tanpa paksaan.',
        tebaStatus: 'Aktif (Siap Panen)',
        schedule: 'Distribusi Kompos ke Subak & Pekebun',
        saldoRp: 31000,
        logs: [
          { date: '13 Des 2026', type: 'teba', desc: 'Eco-Enzyme Sisa Upakara (Tukar Bibit & Poin)', weight: '4 L', value: '+Rp14.000' },
          { date: '07 Des 2026', type: 'anorganik', desc: 'Kaleng Logam & Botol PET (Bank Sampah)', weight: '3 kg', value: '+Rp17.000' }
        ]
      },
      'BTN-04': {
        id: 'BTN-04',
        name: 'I Ketut Dana',
        banjar: 'Banjar Dinas Umadiwang Kawan',
        role: 'Anggota Subak Umadiwang (Penerima Kompos)',
        reason: 'Menutup siklus sirkular dengan menyerap kompos Teba Modern, TPS 3R, serta media tanam derivative products untuk kesuburan sawah tanpa pupuk kimia berlebih.',
        tebaStatus: 'Pemanfaatan Subak Aktif',
        schedule: 'Penyaluran Kompos & Media Tanam Subak',
        saldoRp: 22000,
        logs: [
          { date: '11 Des 2026', type: 'teba', desc: 'Penyaluran Kompos Matang untuk Lahan Subak', weight: '11 kg', value: '+Rp22.000' }
        ]
      }
    },
    activePromoId: 'media-tanam-kayu'
  };

  let state = loadState(STORAGE_KEY, JSON.parse(JSON.stringify(INITIAL_STATE)));

  function persist() {
    saveState(STORAGE_KEY, state);
  }

  function formatRp(num) {
    return 'Rp' + Math.round(num).toLocaleString('id-ID');
  }

  function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  /* ----------------------------------------------------------------
     Shared Theme Control across Pages
     ---------------------------------------------------------------- */
  const themeToggle = document.getElementById('themeToggle');
  const themeLabel = document.getElementById('themeLabel');

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    saveState(THEME_KEY, theme);
    if (themeToggle && themeLabel) {
      const isLight = theme === 'light';
      themeToggle.setAttribute('aria-pressed', String(isLight));
      themeToggle.setAttribute('aria-label', isLight ? 'Ganti ke tema Night' : 'Ganti ke tema Day');
      themeLabel.textContent = isLight ? 'Night' : 'Day';
    }
  }

  const savedTheme = loadState(THEME_KEY, 'light');
  applyTheme(savedTheme === 'dark' ? 'dark' : 'light');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme');
      applyTheme(cur === 'light' ? 'dark' : 'light');
    });
  }

  /* ----------------------------------------------------------------
     Floating Pill Shrink-on-Scroll & Centered Crest Toggle
     ---------------------------------------------------------------- */
  function initFloatingPillScroll() {
    const navEl = document.getElementById('portalNav');
    const brandBtn = document.getElementById('pillBrandToggle');
    if (!navEl || !brandBtn) return;

    let isScrolled = false;

    function syncAria() {
      const collapsed =
        (isScrolled && !navEl.classList.contains('is-expanded')) ||
        (!isScrolled && navEl.classList.contains('is-compact') && !navEl.classList.contains('is-expanded'));
      brandBtn.setAttribute('aria-expanded', String(!collapsed));
    }

    function updateScrollState() {
      const y = window.scrollY || window.pageYOffset || 0;
      if (!isScrolled && y > 64) {
        isScrolled = true;
        navEl.classList.add('is-scrolled');
        navEl.classList.remove('is-compact', 'is-expanded');
        syncAria();
      } else if (isScrolled && y < 28) {
        isScrolled = false;
        navEl.classList.remove('is-scrolled', 'is-expanded', 'is-compact');
        syncAria();
      }
    }

    window.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();

    document.addEventListener('click', (e) => {
      const ktiCard = document.getElementById('sabdaKtiCard');
      const insideCard = ktiCard && ktiCard.contains(e.target);
      if (!navEl.contains(e.target) && !insideCard) {
        if (navEl.classList.contains('is-expanded')) {
          navEl.classList.remove('is-expanded');
          syncAria();
        }
      }
    });

    navEl.addEventListener('mouseenter', () => {
      brandBtn.setAttribute('aria-expanded', 'true');
    });
    navEl.addEventListener('mouseleave', () => {
      syncAria();
    });
  }
  initFloatingPillScroll();

  /* Deep-link query parameters with alias so older quick links map seamlessly */
  const CITIZEN_ALIAS = {
    'QR-BTN-001': 'BTN-01',
    'QR-BTN-002': 'BTN-02',
    'QR-BTN-003': 'BTN-03',
    'QR-BTN-004': 'BTN-04'
  };
  const urlParams = new URLSearchParams(window.location.search);
  const rawCitizenParam = (urlParams.get('citizen') || '').trim().toUpperCase();
  const citizenParam = CITIZEN_ALIAS[rawCitizenParam] || rawCitizenParam;
  const banjarParam = (urlParams.get('banjar') || '').trim();
  if (citizenParam && state.citizens[citizenParam]) {
    state.activeCitizenId = citizenParam;
    persist();
  }

  /* ----------------------------------------------------------------
     Page 1: Beranda (Sistem Ekonomi Sirkular & Indikator IPS)
     ---------------------------------------------------------------- */
  function initBerandaPage() {
    const nodeDetailEl = document.getElementById('nodeDetail');
    if (!nodeDetailEl) return;

    const SYMBIOSIS_NODES = {
      pengrajin: {
        stepLabel: 'Tahap 01 : Hulu Bahan Kayu ke Divisi Kayu',
        title: '1. Pengrajin Ukir Kayu Batannyuh',
        desc: 'Sentra ukiran kayu khas Batannyuh menghasilkan banyak serbuk gergaji dan potongan sisa kayu yang selama ini belum tertampung di Bank Sampah reguler.',
        benefit: 'Bengkel lebih bersih tanpa penumpukan limbah maupun pembakaran, plus memperoleh nilai tukar bahan baku.',
        contribution: 'Memasok serbuk dan potongan kayu terpilah untuk diolah pemuda menjadi media tanam, briket, dan dupa bernilai ekonomi.'
      },
      banksampah: {
        stepLabel: 'Tahap 02 : Pengolah Produk & Pencatat Desa',
        title: '2. Pemuda & Divisi Kayu Bank Sampah',
        desc: 'Pemuda desa (Karang Taruna & STT) membuka divisi khusus limbah kayu tanpa mesin baru. Peran pemuda bukan sekadar mengelola situs, melainkan mengolah produk, mencatat penimbangan, mendampingi warga, dan menggerakkan pemasaran desa.',
        benefit: 'Kemandirian ekonomi pemuda serta terbukanya peluang usaha mikro dari produk turunan limbah dan potensi desa.',
        contribution: 'Mengolah manual serbuk kayu, mencatat insentif warga, menghubungkan kompos ke petani, dan mempromosikan produk lewat media pendukung.'
      },
      teba: {
        stepLabel: 'Tahap 03 : Partisipasi Rumah Non-TPS 3R',
        title: '3. Warga Non-TPS 3R & Teba Modern',
        desc: 'Warga yang masih memakai teba tradisional dirangkul agar beralih bertahap ke Teba Modern tanpa memaksa mulai dari nol. Skema insentif penukaran kompos memberi manfaat nyata sehingga warga tertarik mengubah kebiasaan secara berkelanjutan.',
        benefit: 'Pekarangan bersih bebas bau tanpa iuran berlangganan baru, disertai kompos untuk kebun atau ditukar media tanam.',
        contribution: 'Mengurangi timbulan organik dan plastik ke lingkungan sambil memperluas partisipasi warga dalam pengelolaan dari sumber.'
      },
      tps3r: {
        stepLabel: 'Tahap 04 : Penyangga Komunal & Residu Terkendali',
        title: '4. TPS 3R KSM Bayu Suci',
        desc: 'Fasilitas TPS 3R resmi Desa Batannyuh (berdiri 2016) terintegrasi dengan jalur Teba Modern warga dan Divisi Kayu Bank Sampah agar beban residu lebih terkendali.',
        benefit: 'Beban pemilahan lebih ringan karena limbah kayu ukir dan organik pekarangan sudah tertangani di hulu.',
        contribution: 'Mengolah residu terpilah rumah tangga lintas banjar sekaligus menyuplai kompos komunal untuk lahan tani desa.'
      },
      petani: {
        stepLabel: 'Tahap 05 : Hilir Pertanian & Penutup Siklus Desa',
        title: '5. Subak & Kelompok Tani Batannyuh',
        desc: 'Petani Subak di Desa Batannyuh menjadi hilir penyerap kompos matang dari TPS 3R/Teba Modern serta media tanam olahan limbah kayu pemuda.',
        benefit: 'Mendapat suplai kompos alami dan media tanam lokal yang terjangkau guna menjaga kesuburan lahan sawah serta tegalan.',
        contribution: 'Menutup rantai ekonomi sirkular desa dengan menyerap produk olahan warga dan memperkuat hasil pangan lokal.'
      }
    };

    let nodeTimer = null;

    function paintNodeContent(info) {
      nodeDetailEl.innerHTML = `
        <div class="node-detail-head">
          <span class="node-step-badge">${info.stepLabel}</span>
          <h3>${info.title}</h3>
        </div>
        <p class="node-detail-desc">${info.desc}</p>
        <div class="node-meta">
          <div><strong>Manfaat yang Diterima</strong><span>${info.benefit}</span></div>
          <div><strong>Kontribusi ke Kelompok Lain</strong><span>${info.contribution}</span></div>
        </div>
      `;
    }

    function renderNode(key, withShimmer) {
      const info = SYMBIOSIS_NODES[key];
      if (!info) return;
      document.querySelectorAll('.node-btn[data-node]').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.getAttribute('data-node') === key));
      });
      if (nodeTimer) {
        window.clearTimeout(nodeTimer);
        nodeTimer = null;
      }
      if (withShimmer && !prefersReducedMotion()) {
        nodeDetailEl.innerHTML = `
          <span class="skel-status-text">Memuat alur simbiosis kelompok...</span>
          <div style="display:flex; flex-direction:column; gap:10px;">
            <div class="skel-box skel-line w-md"></div>
            <div class="skel-box skel-line"></div>
            <div class="skel-box skel-line w-lg"></div>
          </div>
        `;
        nodeTimer = window.setTimeout(() => {
          nodeTimer = null;
          paintNodeContent(info);
        }, 200);
      } else {
        paintNodeContent(info);
      }
    }

    document.querySelectorAll('.node-btn[data-node]').forEach((btn) => {
      btn.addEventListener('click', () => renderNode(btn.getAttribute('data-node'), true));
    });
    const nodeParam = (urlParams.get('node') || '').trim();
    renderNode(SYMBIOSIS_NODES[nodeParam] ? nodeParam : 'pengrajin', false);
  }

  /* ----------------------------------------------------------------
     Page 2: Empowerment & Transisi Warga Non-TPS 3R (Bebas Data)
     ---------------------------------------------------------------- */
  function initEmpowermentPage() {
    const selectorEl = document.getElementById('empowermentSelector');
    const detailEl = document.getElementById('empowermentDetail');
    if (!selectorEl || !detailEl) return;

    const EMPOWERMENT_PROFILES = {
      'non-tps3r': {
        title: 'Warga Rumah Tangga Non-TPS 3R',
        challenge: 'Terbiasa membuang sisa rumah tangga di teba tradisional terbuka dan enggan terbebani iuran berlangganan baru.',
        approach: 'Tidak perlu meninggalkan kebiasaan mengolah di pekarangan sendiri. Lubang teba lama cukup dilengkapi buis beton tertutup agar bersih dan rapi.',
        benefit: 'Halaman rumah bebas bau dan bebas asap pembakaran, sambil memperoleh kompos siap pakai untuk tanaman sendiri.',
        youthSupport: 'Kader pemuda banjar mendampingi pengenalan pemilahan awal dan penataan buis secara bertahap di tingkat banjar.'
      },
      pekebun: {
        title: 'Pelaku Upakara & Pekebun Keluarga',
        challenge: 'Menghasilkan sisa janur, bunga canang, serta ranting taman rutin setiap hari yang memakan ruang pekarangan.',
        approach: 'Sisa upakara dan daun kering dimasukkan langsung tanpa plastik atau steples ke lubang Teba Modern untuk penguraian alami.',
        benefit: 'Kompos matang bisa digunakan kembali memupuk bunga upakara dan tanaman dapur, atau ditukar media tanam olahan Divisi Kayu.',
        youthSupport: 'Pemuda Desa mengoordinasikan penyaluran kompos berlebih menuju kebun warga lain dan kelompok tani Subak.'
      },
      lansia: {
        title: 'Warga Lanjut Usia & Tanpa Ponsel Pintar',
        challenge: 'Kesulitan mengakses aplikasi digital atau mengangkut pilahan berat ke lokasi TPS 3R seorang diri.',
        approach: 'Warga cukup memilah dari rumah menggunakan wadah sederhana; seluruh panduan dan koordinasi dilakukan langsung secara luring.',
        benefit: 'Tetap dapat merasakan lingkungan pekarangan yang sehat serta memperoleh hasil tukar manfaat tanpa wajib memiliki aplikasi atau gawai.',
        youthSupport: 'Kader pemuda STT/Karang Taruna per banjar turun langsung mendampingi dan membantu pengangkutan terpilah secara berkala.'
      }
    };

    function renderEmpowermentProfile(key) {
      const info = EMPOWERMENT_PROFILES[key] || EMPOWERMENT_PROFILES['non-tps3r'];
      selectorEl.querySelectorAll('.empower-tab-btn[data-profile]').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.getAttribute('data-profile') === key));
      });
      detailEl.innerHTML = `
        <h3>${info.title}</h3>
        <div class="empower-detail-grid">
          <div class="empower-detail-item">
            <strong>Tantangan Awal di Rumah</strong>
            <span>${info.challenge}</span>
          </div>
          <div class="empower-detail-item">
            <strong>Transisi Tanpa Paksaan</strong>
            <span>${info.approach}</span>
          </div>
          <div class="empower-detail-item">
            <strong>Manfaat Langsung Dirasakan</strong>
            <span>${info.benefit}</span>
          </div>
          <div class="empower-detail-item">
            <strong>Pendampingan Pemuda Banjar</strong>
            <span>${info.youthSupport}</span>
          </div>
        </div>
      `;
    }

    selectorEl.querySelectorAll('.empower-tab-btn[data-profile]').forEach((btn) => {
      btn.addEventListener('click', () => renderEmpowermentProfile(btn.getAttribute('data-profile')));
    });
    renderEmpowermentProfile('non-tps3r');
  }

  /* ----------------------------------------------------------------
     Page 3: Product (Cerita di Balik Karya & Potensi Batannyuh)
     ---------------------------------------------------------------- */
  function initEtalasePage() {
    const productGrid = document.getElementById('productGrid');
    if (!productGrid) return;

    const PRODUCTS = [
      {
        id: 'media-tanam-kayu',
        name: 'Media Tanam Serbuk Kayu Ukir + Kompos',
        cat: 'sirkular',
        badge: 'Derivative Products',
        img: 'assets/sabda-banner-kompos.jpg',
        w: 1344,
        h: 756,
        objPos: 'center center',
        alt: 'Kebun organik Desa Batannyuh yang subur dan kerajinan bambu lokal',
        desc: 'Racikan manual serbuk kayu ukir perajin Batannyuh dan kompos Teba Modern tanpa mesin baru, berpotensi nilai jual tinggi bagi hobi tanaman hias maupun pembibitan.',
        origin: 'Serbuk gergaji kayu sisa pahatan di bengkel ukir Batannyuh yang sebelumnya menumpuk karena belum tertampung di Bank Sampah reguler.',
        maker: 'Pemuda Divisi Kayu Bank Sampah & Karang Taruna mengayak dan mencampur serbuk dengan kompos pekarangan secara manual.',
        impact: 'Bengkel perajin terhindar dari pembakaran limbah, sementara kebun warga dan lahan Subak memperoleh media tanam gembur lokal. Potensi nilai jual produk turunan ini terbuka luas di kalangan penghobi tanaman hias, nursery kebun, hingga kebutuhan agrowisata sekitar Marga.',
        contact: 'Balai Divisi Kayu & Banjar Dinas Batannyuh Kaja',
        shortLoc: 'Batannyuh Kaja'
      },
      {
        id: 'kompos-teba',
        name: 'Kompos Matang Teba Modern & Kebun Subak',
        cat: 'sirkular',
        badge: 'Derivative Products',
        img: 'assets/sabda-doc-teba.jpg',
        w: 424,
        h: 401,
        objPos: 'center 48%',
        alt: 'Dokumentasi unit Teba Modern Organik berbahan buis beton tertutup di Desa Batannyuh beserta sarana organik',
        desc: 'Hasil penguraian alami sisa dapur, daun kering, dan canang dari pekarangan warga non-TPS 3R serta TPS 3R dengan potensi nilai jual stabil sebagai pupuk organik.',
        origin: 'Sisa organik harian rumah tangga dan sarana upakara di 4 Banjar Dinas yang diolah di pekarangan maupun di TPS 3R KSM Bayu Suci.',
        maker: 'Warga pemakai Teba Modern, kader pemuda banjar, dan pengelola KSM Bayu Suci menjaga pemilahan bersih sejak dari dapur.',
        impact: 'Warga non-TPS 3R merasakan langsung manfaat kompos di pekarangan sehingga terdorong menjaga kebersihan lingkungan secara berkelanjutan. Kelebihan hasil kompos matang menyimpan potensi nilai jual ekonomis untuk disuplai ke kelompok tani Subak dan pekebun organik desa.',
        contact: 'Pekarangan Teba Modern 4 Banjar & TPS 3R KSM Bayu Suci',
        shortLoc: '4 Banjar & TPS 3R'
      },
      {
        id: 'briket-kayu-ukir',
        name: 'Briket Padat & Olahan Sisa Kayu Ukir',
        cat: 'sirkular',
        badge: 'Derivative Products',
        img: 'assets/sabda-dest-ukir.jpg',
        w: 864,
        h: 1152,
        objPos: 'center 42%',
        alt: 'Perajin ukir kayu Desa Batannyuh bekerja dengan tatah dan serbuk ukiran',
        desc: 'Pemanfaatan potongan sisa kayu keras perajin menjadi bahan bakar padat alternatif berpotensi nilai jual menarik untuk UMKM kuliner dan pengasapan tradisional.',
        origin: 'Potongan kecil dan tatalan kayu keras sisa pembuatan ukiran Patra serta relief khas perajin Batannyuh.',
        maker: 'Pemuda STT dan Divisi Pengolahan Manual menyortir potongan kayu kering untuk diolah sederhana tanpa ketergantungan mesin berat.',
        impact: 'Mengubah sisa bengkel yang tidak bernilai menjadi energi alternatif sekaligus menciptakan kerja sama rutin antara perajin dan pemuda. Produk turunan ini memiliki potensi nilai jual ekonomi sirkular bagi warung kuliner panggang, industri olahan rumah tangga, dan penginapan bernuansa alam di Tabanan.',
        contact: 'Koridor Sentra Ukir Jl. Wisnu Marga, Batannyuh',
        shortLoc: 'Jl. Wisnu Marga'
      },
      {
        id: 'dupa-suvenir-patra',
        name: 'Dupa Herbal & Suvenir Mini Ukir Patra',
        cat: 'sirkular',
        badge: 'Derivative Products',
        img: 'assets/sabda-blog-pilah.jpg',
        w: 1344,
        h: 756,
        objPos: 'center center',
        alt: 'Keranjang anyaman bambu berisi bahan organik dan hasil pilahan alami desa',
        desc: 'Kerajinan cendera mata dan dupa aromaterapi berbahan serbuk kayu cempaka serta serpihan ukiran motif Patra, memiliki potensi nilai jual untuk wisata budaya dan upakara.',
        origin: 'Serbuk halus kayu wangi dan serpihan ukiran bermutu yang tersisa setelah pengerjaan patung atau ornamen kayu.',
        maker: 'Kolaborasi perajin senior dan kader pemasaran pemuda mengubah bahan sisa tersebut menjadi kerajinan tangan ramah lingkungan.',
        impact: 'Memperpanjang siklus guna kayu ukir hingga bagian terkecil dan mengenalkan identitas seni Batannyuh ke pengunjung desa. Keunikan motif seni Bali dan aroma kayu alami memberi potensi nilai jual tambah sebagai oleh-oleh wisata budaya serta perlengkapan upakara.',
        contact: 'Sentra Kerajinan Batannyuh Kelod & Kaja',
        shortLoc: 'Batannyuh Kelod & Kaja'
      },
      {
        id: 'jamu-asman',
        name: 'Jamu Tradisional Asman Cahaya Cinta Kasih',
        cat: 'lapak',
        badge: 'Village Potential',
        img: 'assets/sabda-doc-jamu.jpg',
        w: 480,
        h: 640,
        fit: 'contain',
        objPos: 'center center',
        alt: 'Dokumentasi jamu kunyit botol bersama rimpang kunyit segar dan jeruk nipis di Desa Batannyuh',
        desc: 'Racikan jamu keluarga varian Kunyit, Bunga Teleng, Ramjreng, dan Rosela olahan kelompok Asman Batannyuh.',
        origin: 'Tanaman obat keluarga (TOGA) dan rempah pekarangan rumah yang dirawat oleh warga di Desa Batannyuh.',
        maker: 'Kelompok Asuhan Mandiri (Asman) Cahaya Cinta Kasih meracik jamu higienis, dibantu pemuda desa mempromosikan ceritanya.',
        impact: 'Mengangkat karya UMKM keluarga Batannyuh sekaligus mendorong pemanfaatan pekarangan hijau di tiap rumah tangga.',
        contact: 'Kelompok Asman & Kantor Perbekel Jl. Wisnu Marga No. 83',
        shortLoc: 'Batannyuh Kelod'
      },
      {
        id: 'tubing-yeh-sungi',
        name: 'Wisata Air Tubing Sungai Yeh Sungi',
        cat: 'lapak',
        badge: 'Village Potential',
        img: 'assets/sabda-doc-yehsungi.jpg',
        w: 768,
        h: 1024,
        objPos: 'center 42%',
        alt: 'Dokumentasi aliran Tukad Yeh Sungi bersama bendung dan jembatan hijau di Desa Batannyuh',
        desc: 'Susur aliran sungai alami Tukad Yeh Sungi di lembah timur desa bersama pemandu lokal Batannyuh.',
        origin: 'Aliran sungai dan tebing lembah asri Tukad Yeh Sungi yang membentang di batas timur wilayah Desa Batannyuh.',
        maker: 'Pengelola wisata lokal bersama pemuda desa merawat kebersihan sempadan sungai dan memandu kunjungan wisatawan.',
        impact: 'Menjaga sungai tetap bebas sampah plastik karena kelestarian aliran air berdampak langsung pada daya tarik wisata desa.',
        contact: 'Lembah Tukad Yeh Sungi, Sisi Timur Desa Batannyuh',
        shortLoc: 'Tukad Yeh Sungi'
      },
      {
        id: 'subak-batannyuh',
        name: 'Kawasan Subak & Pertanian Lokal Batannyuh',
        cat: 'lapak',
        badge: 'Village Potential',
        img: 'assets/sabda-doc-subak.jpg',
        w: 1024,
        h: 768,
        objPos: 'center 52%',
        alt: 'Dokumentasi hamparan sawah Subak Guama Desa Batannyuh di bawah langit cerah',
        desc: 'Bentang persawahan Subak tradisional yang menjadi hilir penyerap kompos alami dan media tanam desa.',
        origin: 'Lahan sawah dan tegalan subur yang dikelola turun-temurun oleh krama Subak di wilayah Guama, Umadiwang, dan Batannyuh.',
        maker: 'Kelompok tani Subak bekerja sama dengan TPS 3R dan Teba Modern untuk mengganti sebagian pupuk kimia dengan kompos lokal.',
        impact: 'Menjaga kesuburan tanah jangka panjang dan menutup siklus ekonomi sirkular dari pekarangan kembali ke pangan desa.',
        contact: 'Area Persawahan Subak Guama, Umadiwang, & Batannyuh',
        shortLoc: 'Subak Batannyuh'
      },
      {
        id: 'ukiran-batannyuh',
        name: 'Seni Ukiran Kayu Khas Desa Batannyuh',
        cat: 'lapak',
        badge: 'Village Potential',
        img: 'assets/sabda-doc-ukiran.jpg',
        w: 768,
        h: 1024,
        objPos: 'center 48%',
        alt: 'Dokumentasi deretan tiang saka dan ukiran kayu berprada emas merah di bengkel pengrajin Desa Batannyuh',
        desc: 'Kerajinan ukir kayu tradisional khas Batannyuh, mulai dari tiang saka hingga ornamen berprada emas dan merah.',
        origin: 'Warisan keterampilan pahat dan ukir kayu motif Bali milik para perajin lokal di koridor seni Desa Batannyuh.',
        maker: 'Pengrajin ukir kayu Batannyuh menghasilkan karya arsitektur tradisional Bali sekaligus memasok sisa serbuk dan potongan kayu ke Divisi Kayu pemuda.',
        impact: 'Mengangkat pamor sentra ukir Batannyuh sekaligus menggerakkan ekonomi sirkular lewat pemanfaatan limbah kayu bengkel.',
        contact: 'Bengkel Pengrajin Ukir Koridor Jl. Wisnu Marga, Batannyuh',
        shortLoc: 'Sentra Ukir Batannyuh'
      }
    ];

    let activeCategory = 'all';
    const productLoading = document.getElementById('productLoading');
    const productEmpty = document.getElementById('productEmpty');
    const productSearch = document.getElementById('productSearch');
    let productTimer = null;

    function renderMediaInner(prod) {
      if (prod.fit === 'contain') {
        return `<img class="media-bg" src="${prod.img}" alt="" aria-hidden="true"><img class="media-fg" src="${prod.img}" alt="${prod.alt}" width="${prod.w}" height="${prod.h}" style="object-position:${prod.objPos};">`;
      }
      return `<img src="${prod.img}" alt="${prod.alt}" width="${prod.w}" height="${prod.h}" style="object-position:${prod.objPos};">`;
    }

    function buildMediaMarkup(prod, cls) {
      const mod = prod.fit === 'contain' ? ' is-contain' : '';
      return `<div class="${cls}${mod}">${renderMediaInner(prod)}</div>`;
    }

    function renderSpotlight(prod) {
      if (!prod) return;
      state.activePromoId = prod.id;
      const mediaEl = document.getElementById('promoMedia');
      const badgeEl = document.getElementById('promoBadge');
      const headingEl = document.getElementById('cartHeading');
      const descEl = document.getElementById('promoDesc');
      const originEl = document.getElementById('promoOrigin');
      const makerEl = document.getElementById('promoMaker');
      const impactEl = document.getElementById('promoImpact');
      const contactEl = document.getElementById('promoContact');
      if (mediaEl) {
        mediaEl.className = prod.fit === 'contain' ? 'spotlight-media is-contain' : 'spotlight-media';
        mediaEl.innerHTML = renderMediaInner(prod);
      }
      if (badgeEl) {
        badgeEl.className = prod.cat === 'lapak' ? 'tag-real' : 'tag-sim';
        badgeEl.textContent = prod.badge;
      }
      if (headingEl) headingEl.textContent = prod.name;
      if (descEl) descEl.textContent = prod.desc;
      if (originEl) originEl.textContent = prod.origin;
      if (makerEl) makerEl.textContent = prod.maker;
      if (impactEl) impactEl.textContent = prod.impact;
      if (contactEl) contactEl.textContent = prod.contact;

      productGrid.querySelectorAll('.product-card[data-id]').forEach((card) => {
        const isCur = card.getAttribute('data-id') === prod.id;
        card.classList.toggle('is-selected', isCur);
        const btn = card.querySelector('[data-select]');
        if (btn) {
          btn.setAttribute('aria-pressed', String(isCur));
          btn.textContent = isCur ? 'Reading' : 'More About It';
        }
      });
    }

    function paintProducts() {
      if (productLoading) productLoading.hidden = true;
      const q = productSearch.value.trim().toLowerCase();
      const items = PRODUCTS.filter((p) => {
        const catOk = activeCategory === 'all' || p.cat === activeCategory;
        const qOk = !q ||
          p.name.toLowerCase().includes(q) ||
          p.desc.toLowerCase().includes(q) ||
          p.origin.toLowerCase().includes(q) ||
          p.maker.toLowerCase().includes(q) ||
          p.shortLoc.toLowerCase().includes(q);
        return catOk && qOk;
      });

      if (items.length === 0) {
        productGrid.hidden = true;
        productGrid.innerHTML = '';
        productEmpty.hidden = false;
        return;
      }
      productEmpty.hidden = true;
      productGrid.hidden = false;
      productGrid.innerHTML = items.map((p) => {
        const isCur = p.id === state.activePromoId;
        return `
          <article class="product-card story-card${isCur ? ' is-selected' : ''}" data-id="${p.id}">
            <div>
              ${buildMediaMarkup(p, 'story-media')}
              <span class="${p.cat === 'lapak' ? 'tag-real' : 'tag-sim'}">${p.badge}</span>
              <h2>${p.name}</h2>
              <p>${p.desc}</p>
              <div class="story-chain">
                <div><strong>Asal:</strong> <span>${p.origin}</span></div>
                <div><strong>Penggerak:</strong> <span>${p.maker}</span></div>
              </div>
            </div>
            <div class="product-foot">
              <span class="story-loc">${p.shortLoc}</span>
              <button type="button" class="btn btn-primary" data-select="${p.id}" aria-pressed="${String(isCur)}">${isCur ? 'Reading' : 'More About It'}</button>
            </div>
          </article>
        `;
      }).join('');

      productGrid.querySelectorAll('[data-select]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const pid = btn.getAttribute('data-select');
          const chosen = PRODUCTS.find((p) => p.id === pid);
          if (!chosen) return;
          renderSpotlight(chosen);
          persist();
        });
      });
    }

    function renderProducts(withShimmer) {
      if (productTimer) {
        window.clearTimeout(productTimer);
        productTimer = null;
      }
      if (withShimmer && productLoading && !prefersReducedMotion()) {
        productGrid.hidden = true;
        productEmpty.hidden = true;
        productLoading.hidden = false;
        productTimer = window.setTimeout(() => {
          productTimer = null;
          paintProducts();
        }, 300);
      } else {
        paintProducts();
      }
    }

    document.querySelectorAll('.filter-btn[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-cat');
        document.querySelectorAll('.filter-btn[data-cat]').forEach((b) => {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        renderProducts(true);
      });
    });

    productSearch.addEventListener('input', () => renderProducts(false));
    document.getElementById('resetProductFilter').addEventListener('click', () => {
      activeCategory = 'all';
      productSearch.value = '';
      document.querySelectorAll('.filter-btn[data-cat]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-cat') === 'all'));
      });
      renderProducts(true);
    });

    const initialPromo = PRODUCTS.find((p) => p.id === state.activePromoId) || PRODUCTS[0];
    renderSpotlight(initialPromo);
    renderProducts(true);
  }

  /* ----------------------------------------------------------------
     Page 4: Yowana Corner / Yowana Task
     ---------------------------------------------------------------- */
  function initPojokPemudaPage() {
    const sortingPathsGrid = document.getElementById('sortingPathsGrid');
    if (!sortingPathsGrid) return;

    const pilahLoading = document.getElementById('pilahLoading');

    if (pilahLoading && !prefersReducedMotion()) {
      sortingPathsGrid.hidden = true;
      pilahLoading.hidden = false;
      window.setTimeout(() => {
        pilahLoading.hidden = true;
        sortingPathsGrid.hidden = false;
      }, 340);
    }

    const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
    function activateTab(tab) {
      tabs.forEach((t) => {
        const selected = t === tab;
        t.setAttribute('aria-selected', String(selected));
        t.setAttribute('tabindex', selected ? '0' : '-1');
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !selected;
      });
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activateTab(tab));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          const next = tabs[(idx + 1) % tabs.length];
          next.focus();
          activateTab(next);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
          prev.focus();
          activateTab(prev);
        }
      });
    });

    const TEBA_LAYER_COPY = {
      tutup: 'Tutup Beton Berlubang: Mencegah bau keluar, mencegah air hujan menggenang, dan memudahkan warga memasukkan sampah organik dapur atau sisa sarana upakara.',
      dinding: 'Dinding Buis Beton (1 sampai 2 Meter): Menahan dinding tanah agar tidak longsor di pekarangan sempit sambil menjaga sirkulasi udara tetap berlangsung.',
      kompos: 'Lapisan Penguraian & Panen: Sampah organik berubah menjadi pupuk kompos padat dan cair yang siap dipanen warga untuk ditukar di Bank Sampah atau disalurkan ke subak.',
      dasar: 'Dasar Tanah Terbuka: Tidak disemen pada bagian bawah sehingga cacing dan mikroorganisme pengurai alami masuk serta berfungsi sebagai biopori resapan air.'
    };
    const tebaLayerInfo = document.getElementById('tebaLayerInfo');
    const tebaFigureWrap = document.getElementById('tebaFigureWrap');
    if (tebaFigureWrap) {
      const tebaImg = tebaFigureWrap.querySelector('img');
      const markTebaReady = () => tebaFigureWrap.classList.add('is-loaded');
      if (tebaImg && tebaImg.complete && tebaImg.naturalWidth > 0) {
        markTebaReady();
      } else if (tebaImg) {
        tebaImg.addEventListener('load', markTebaReady, { once: true });
        tebaImg.addEventListener('error', markTebaReady, { once: true });
      }
    }

    function selectTebaLayer(key) {
      document.querySelectorAll('.teba-step-btn').forEach((b) => {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-layer') === key));
      });
      if (tebaLayerInfo) tebaLayerInfo.textContent = TEBA_LAYER_COPY[key] || '';
      document.querySelectorAll('[data-teba-hit]').forEach((grp) => {
        grp.classList.toggle('is-active', grp.getAttribute('data-teba-hit') === key);
      });
    }
    document.querySelectorAll('.teba-step-btn').forEach((btn) => {
      btn.addEventListener('click', () => selectTebaLayer(btn.getAttribute('data-layer')));
    });
    document.querySelectorAll('[data-teba-hit]').forEach((grp) => {
      grp.addEventListener('click', () => selectTebaLayer(grp.getAttribute('data-teba-hit')));
    });
    selectTebaLayer('tutup');

    const hashTarget = window.location.hash.replace('#', '');
    if (hashTarget === 'tab-teba') {
      const targetTab = document.getElementById(hashTarget);
      if (targetTab) {
        if (pilahLoading) pilahLoading.hidden = true;
        sortingPathsGrid.hidden = false;
        activateTab(targetTab);
      }
    }
  }

  function initScrollReveal() {
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      document.documentElement.classList.remove('has-reveal');
      return;
    }
    const selectorList = [
      '.fact-item',
      '.beranda-grid > *',
      '.empower-compare > *',
      '.empower-split > *',
      '.empower-table-panel',
      '.etalase-controls',
      '.tablist',
      '.teba-layout .panel',
      '.yowana-quick-panel',
      'footer'
    ];
    const candidates = Array.from(document.querySelectorAll(selectorList.join(', ')))
      .filter((el) => !el.closest('[hidden]'));
    if (!candidates.length) return;

    const isMobile = (window.innerWidth || 1200) <= 760;
    const parentCounts = new WeakMap();
    candidates.forEach((el) => {
      const parent = el.parentElement;
      const idx = parent ? (parentCounts.get(parent) || 0) : 0;
      if (parent) parentCounts.set(parent, idx + 1);
      const delayMs = isMobile ? 0 : Math.min(idx, 3) * 80;
      if (delayMs > 0) el.style.setProperty('--reveal-delay', `${delayMs}ms`);
      el.classList.add('reveal-up');
    });

    const revealElement = (el) => {
      if (!el || el.dataset.revealDone === '1') return;
      el.dataset.revealDone = '1';
      const rawDelay = getComputedStyle(el).getPropertyValue('--reveal-delay').trim();
      const delayMs = rawDelay.endsWith('ms') ? (parseFloat(rawDelay) || 0)
        : rawDelay.endsWith('s') ? ((parseFloat(rawDelay) || 0) * 1000)
        : 0;
      el.classList.add('is-visible');
      let cleaned = false;
      const finish = () => {
        if (cleaned) return;
        cleaned = true;
        el.classList.remove('reveal-up', 'is-visible');
        el.style.removeProperty('--reveal-delay');
      };
      el.addEventListener('transitionend', (ev) => {
        if (ev.target === el && (ev.propertyName === 'transform' || ev.propertyName === 'opacity')) {
          finish();
        }
      }, { once: true });
      window.setTimeout(finish, delayMs + 760);
    };

    const checkVisible = () => {
      const thresholdY = (window.innerHeight || 900) * 0.96;
      candidates.forEach((el) => {
        if (el.dataset.revealDone === '1') return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= thresholdY) {
          revealElement(el);
        }
      });
    };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            revealElement(entry.target);
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });
      candidates.forEach((el) => io.observe(el));
    }

    window.addEventListener('scroll', checkVisible, { passive: true });
    window.addEventListener('resize', checkVisible, { passive: true });
    requestAnimationFrame(() => requestAnimationFrame(checkVisible));
  }

  initBerandaPage();
  initEmpowermentPage();
  initEtalasePage();
  initPojokPemudaPage();
  initScrollReveal();
})();
