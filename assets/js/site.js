/* El Redeny Company — Public Website Interactions (AR/EN, Catalog Filter, Lightbox, RFQ) */
(function () {
  'use strict';

  const LANG_KEY = 'elredeny_site_lang';
  const COMP = window.ELREDENY_COMPANY || {};
  const CATS = window.ELREDENY_CATEGORIES || [];
  const PRODS = window.ELREDENY_PRODUCTS || [];
  const FEATURED_SKUS = ['ER-MC-047', 'ER-PF-011', 'ER-TC-031', 'ER-ED-022'];

  function getLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'en' || saved === 'ar') return saved;
    } catch (e) {}
    return 'ar';
  }

  function applyLang(lang) {
    const isEn = lang === 'en';
    document.documentElement.lang = isEn ? 'en' : 'ar';
    document.documentElement.dir = isEn ? 'ltr' : 'rtl';
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}

    document.querySelectorAll('[data-ar][data-en]').forEach((el) => {
      el.textContent = isEn ? el.getAttribute('data-en') : el.getAttribute('data-ar');
    });
    document.querySelectorAll('[data-ar-placeholder][data-en-placeholder]').forEach((el) => {
      el.placeholder = isEn ? el.getAttribute('data-en-placeholder') : el.getAttribute('data-ar-placeholder');
    });
    const titleEl = document.querySelector('title[data-ar][data-en]');
    if (titleEl) {
      document.title = isEn ? titleEl.getAttribute('data-en') : titleEl.getAttribute('data-ar');
    }
    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.textContent = isEn ? 'العربية' : 'EN';
      langBtn.setAttribute('aria-label', isEn ? 'Switch to Arabic' : 'Switch to English');
    }

    renderHomeCategories(lang);
    renderFeaturedProducts(lang);
    renderProductsPage(lang);
  }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function waUrl(text) {
    const phone = COMP.whatsapp || '201020076343';
    return 'https://wa.me/' + phone + '?text=' + encodeURIComponent(text);
  }

  function buildProductCardHtml(p, isEn) {
    const name = isEn ? p.en : p.ar;
    const spec = isEn ? p.spec_en : p.spec_ar;
    const unit = isEn ? p.unit_en : p.unit_ar;
    const askMsg = isEn
      ? 'Hello El Redeny Company, I would like a price quote for: ' + p.en + ' (' + p.sku + ')'
      : 'السلام عليكم شركة الرديني، أرغب في معرفة سعر الصنف: ' + p.ar + ' (' + p.sku + ')';
    const btnTxt = isEn ? 'Ask price' : 'اطلب السعر';
    return '<article class="product-card">' +
      '<div class="product-photo" data-sku="' + escapeHtml(p.sku) + '" role="button" tabindex="0" aria-label="' + escapeHtml(name) + '">' +
        '<img src="assets/images/products/' + escapeHtml(p.img) + '" alt="' + escapeHtml(name) + '" loading="lazy">' +
      '</div>' +
      '<div class="product-body">' +
        '<div class="product-meta"><span>' + escapeHtml(p.brand) + '</span><span class="mono">' + escapeHtml(p.sku) + '</span></div>' +
        '<h3 class="product-title">' + escapeHtml(name) + '</h3>' +
        '<p class="product-specs">' + escapeHtml(spec) + '</p>' +
        '<div class="product-foot">' +
          '<span class="product-unit">' + escapeHtml(unit) + '</span>' +
          '<a class="btn btn-sm btn-wa" href="' + escapeHtml(waUrl(askMsg)) + '" target="_blank" rel="noopener">' + escapeHtml(btnTxt) + '</a>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function bindLightboxTriggers(container) {
    if (!container) return;
    container.querySelectorAll('.product-photo[data-sku]').forEach((el) => {
      const open = () => openProductModal(el.getAttribute('data-sku'));
      el.addEventListener('click', open);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function ensureModal() {
    let backdrop = document.getElementById('productModal');
    if (backdrop) return backdrop;
    backdrop = document.createElement('div');
    backdrop.id = 'productModal';
    backdrop.className = 'modal-backdrop';
    backdrop.innerHTML =
      '<div class="modal-box" role="dialog" aria-modal="true">' +
        '<div class="modal-img-wrap"><img id="pmImg" src="" alt=""></div>' +
        '<div class="modal-content">' +
          '<button type="button" class="modal-close" id="pmClose" aria-label="Close">×</button>' +
          '<div class="product-meta"><span id="pmBrand"></span><span class="mono" id="pmSku"></span></div>' +
          '<h3 id="pmTitle"></h3>' +
          '<p id="pmSpec"></p>' +
          '<p id="pmUnit" style="font-size:13px;color:var(--muted);"></p>' +
          '<div style="margin-top:auto;padding-top:12px;">' +
            '<a id="pmWa" class="btn btn-wa" style="width:100%;" target="_blank" rel="noopener"></a>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(backdrop);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.classList.remove('open');
    });
    backdrop.querySelector('#pmClose').addEventListener('click', () => backdrop.classList.remove('open'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') backdrop.classList.remove('open');
    });
    return backdrop;
  }

  function openProductModal(sku) {
    const p = PRODS.find((item) => item.sku === sku);
    if (!p) return;
    const isEn = getLang() === 'en';
    const modal = ensureModal();
    const name = isEn ? p.en : p.ar;
    modal.querySelector('#pmImg').src = 'assets/images/products/' + p.img;
    modal.querySelector('#pmImg').alt = name;
    modal.querySelector('#pmBrand').textContent = p.brand;
    modal.querySelector('#pmSku').textContent = p.sku;
    modal.querySelector('#pmTitle').textContent = name;
    modal.querySelector('#pmSpec').textContent = isEn ? p.spec_en : p.spec_ar;
    modal.querySelector('#pmUnit').textContent = (isEn ? 'Unit: ' : 'الوحدة: ') + (isEn ? p.unit_en : p.unit_ar);
    const askMsg = isEn
      ? 'Hello El Redeny Company, I would like a price quote for: ' + p.en + ' (' + p.sku + ')'
      : 'السلام عليكم شركة الرديني، أرغب في معرفة سعر الصنف: ' + p.ar + ' (' + p.sku + ')';
    const waLink = modal.querySelector('#pmWa');
    waLink.href = waUrl(askMsg);
    waLink.textContent = isEn ? 'Request price on WhatsApp' : 'اطلب السعر عبر واتساب';
    modal.classList.add('open');
  }

  function renderHomeCategories(lang) {
    const grid = document.getElementById('homeCatGrid');
    if (!grid) return;
    const isEn = lang === 'en';
    grid.innerHTML = CATS.map((c, idx) => {
      const count = PRODS.filter((p) => p.cat === c.id).length;
      const title = isEn ? c.en : c.ar;
      const desc = isEn ? c.desc_en : c.desc_ar;
      const cta = isEn ? 'Browse category' : 'تصفّح القسم';
      const arrow = isEn ? '→' : '←';
      const countTxt = isEn ? count + ' items' : count + ' أصناف';
      const featuredCls = idx === 6 ? ' is-featured' : '';
      return '<a class="cat-card' + featuredCls + '" href="products.html?cat=' + encodeURIComponent(c.slug) + '">' +
        '<div class="cat-thumb"><img src="' + escapeHtml(c.thumb) + '" alt="' + escapeHtml(title) + '" loading="lazy"></div>' +
        '<div class="cat-card-body">' +
          '<span class="cat-count">' + escapeHtml(countTxt) + '</span>' +
          '<h3>' + escapeHtml(title) + '</h3>' +
          '<p>' + escapeHtml(desc) + '</p>' +
          '<div class="cat-card-foot"><span>' + escapeHtml(cta) + '</span><span>' + arrow + '</span></div>' +
        '</div>' +
      '</a>';
    }).join('');
  }

  function renderFeaturedProducts(lang) {
    const grid = document.getElementById('featuredProductsGrid');
    if (!grid) return;
    const isEn = lang === 'en';
    const items = FEATURED_SKUS.map((sku) => PRODS.find((p) => p.sku === sku)).filter(Boolean);
    grid.innerHTML = items.map((p) => buildProductCardHtml(p, isEn)).join('');
    bindLightboxTriggers(grid);
  }

  let activeCatSlug = 'all';
  let searchTerm = '';

  function initCatalogStateFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('cat');
    if (cat && CATS.some((c) => c.slug === cat)) {
      activeCatSlug = cat;
    }
  }

  function renderProductsPage(lang) {
    const tabsEl = document.getElementById('filterTabs');
    const gridEl = document.getElementById('productsGrid');
    const countEl = document.getElementById('resultCount');
    if (!tabsEl || !gridEl) return;

    const isEn = lang === 'en';
    const allLabel = isEn ? 'All categories' : 'كل الأقسام';
    tabsEl.innerHTML =
      '<button type="button" class="filter-tab' + (activeCatSlug === 'all' ? ' active' : '') + '" data-slug="all">' + escapeHtml(allLabel) + '</button>' +
      CATS.map((c) => {
        const lbl = isEn ? c.en : c.ar;
        return '<button type="button" class="filter-tab' + (activeCatSlug === c.slug ? ' active' : '') + '" data-slug="' + escapeHtml(c.slug) + '">' + escapeHtml(lbl) + '</button>';
      }).join('');

    tabsEl.querySelectorAll('.filter-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCatSlug = btn.getAttribute('data-slug') || 'all';
        const url = new URL(window.location.href);
        if (activeCatSlug === 'all') url.searchParams.delete('cat');
        else url.searchParams.set('cat', activeCatSlug);
        window.history.replaceState({}, '', url);
        renderProductsPage(getLang());
      });
    });

    const catObj = activeCatSlug === 'all' ? null : CATS.find((c) => c.slug === activeCatSlug);
    const q = searchTerm.trim().toLowerCase();
    const filtered = PRODS.filter((p) => {
      if (catObj && p.cat !== catObj.id) return false;
      if (!q) return true;
      return (p.ar + ' ' + p.en + ' ' + p.sku + ' ' + p.brand + ' ' + p.spec_ar + ' ' + p.spec_en).toLowerCase().includes(q);
    });

    if (countEl) {
      countEl.textContent = isEn
        ? filtered.length + ' of ' + PRODS.length + ' products'
        : filtered.length + ' من ' + PRODS.length + ' منتج';
    }

    if (filtered.length === 0) {
      gridEl.innerHTML = '<div class="empty-state" style="grid-column:1/-1;">' +
        escapeHtml(isEn ? 'No matching products found. Try another keyword or switch category.' : 'لا توجد منتجات مطابقة للبحث. جرّب كلمة أخرى أو اختر «كل الأقسام».') +
        '</div>';
      return;
    }

    gridEl.innerHTML = filtered.map((p) => buildProductCardHtml(p, isEn)).join('');
    bindLightboxTriggers(gridEl);
  }

  function initSearch() {
    const inp = document.getElementById('catalogSearch');
    if (!inp) return;
    inp.addEventListener('input', () => {
      searchTerm = inp.value;
      renderProductsPage(getLang());
    });
  }

  function initMenuToggle() {
    const btn = document.getElementById('menuToggle');
    const nav = document.getElementById('siteNav');
    if (!btn || !nav) return;
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  function initInquiryForm() {
    const form = document.getElementById('inquiryForm');
    if (!form) return;
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const isEn = getLang() === 'en';
      const name = (form.full_name.value || '').trim();
      const company = (form.company.value || '').trim();
      const phone = (form.phone.value || '').trim();
      const topic = (form.topic.value || '').trim();
      const message = (form.message.value || '').trim();
      if (!name || !phone || !message) return;

      const lines = isEn
        ? [
            'Hello El Redeny Company,',
            'Name: ' + name,
            company ? 'Company / Factory: ' + company : '',
            'Phone: ' + phone,
            topic ? 'Inquiry type: ' + topic : '',
            'Details: ' + message
          ]
        : [
            'السلام عليكم شركة الرديني،',
            'الاسم: ' + name,
            company ? 'الشركة / المصنع: ' + company : '',
            'الهاتف: ' + phone,
            topic ? 'نوع الطلب: ' + topic : '',
            'التفاصيل: ' + message
          ];
      window.open(waUrl(lines.filter(Boolean).join('\n')), '_blank', 'noopener');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initCatalogStateFromUrl();
    initSearch();
    initMenuToggle();
    initInquiryForm();
    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        applyLang(getLang() === 'ar' ? 'en' : 'ar');
      });
    }
    applyLang(getLang());
  });
})();
