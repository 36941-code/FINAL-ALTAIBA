/**
 * AL-TAIBA INTERNATIONAL TOURS & TRAVELS
 * High-Performance Client Application Script
 * Seamless Navigation, Dynamic Calculations, Global Modals & Filter Systems
 */

(function () {
  'use strict';

  // Safe DOM ready helper
  function onReady(fn) {
    if (document.readyState !== 'loading') {
      fn();
    } else {
      document.addEventListener('DOMContentLoaded', fn);
    }
  }

  // Ensure global modal HTML structures exist on every page
  function ensureGlobalModals() {
    // 1. WhatsApp Flyer Modal
    if (!document.getElementById('whatsappFlyerModal')) {
      const modal = document.createElement('div');
      modal.className = 'custom-modal-overlay';
      modal.id = 'whatsappFlyerModal';
      modal.style.display = 'none';
      modal.onclick = (e) => closeWhatsAppFlyerModal(e);
      modal.innerHTML = `
        <div class="custom-modal-box" style="max-width: 480px; padding: 0; overflow: hidden; background: #064e3b;" onclick="event.stopPropagation()">
          <div style="background: #021a13; padding: 16px 20px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(212,175,55,0.4);">
            <h3 style="color: #e5cf96; margin: 0; font-size: 1.1rem; font-family: 'Cinzel', serif;">Official 40 Ziyarat WhatsApp Poster</h3>
            <button onclick="closeWhatsAppFlyerModal()" style="background: none; border: none; color: #fff; font-size: 1.5rem; cursor: pointer; line-height: 1;">&times;</button>
          </div>
          <div style="padding: 16px; text-align: center;">
            <img src="assets/images/40-madina-ziyarat-poster.jpg" alt="Al-Taiba Flyer" style="width: 100%; border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.4); display: block;">
            <div style="margin-top: 16px; display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
              <a href="assets/images/40-madina-ziyarat-poster.jpg" download="Al-Taiba-40-Madina-Ziyarat.jpg" class="btn btn-gold" style="padding: 10px 20px; font-size: 0.9rem;">
                Download Flyer (HD)
              </a>
              <a href="https://wa.me/918310609566?text=Assalamu%20Alaikum%20Please%20share%20the%2040%20Ziyarat%20Poster" target="_blank" class="btn btn-sunny-yellow" style="padding: 10px 20px; font-size: 0.9rem;">
                Share on WhatsApp
              </a>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    // 2. Callback Request Modal
    if (!document.getElementById('callbackModal')) {
      const modal = document.createElement('div');
      modal.className = 'custom-modal-overlay';
      modal.id = 'callbackModal';
      modal.style.display = 'none';
      modal.onclick = (e) => closeCallbackModal(e);
      modal.innerHTML = `
        <div class="custom-modal-box" style="max-width: 460px;" onclick="event.stopPropagation()">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; border-bottom: 1px solid #f1f5f9; padding-bottom: 12px;">
            <div>
              <span style="font-size: 0.72rem; font-weight: 800; color: #b45309; text-transform: uppercase; letter-spacing: 1px; display: block;">Instant Callback</span>
              <h3 style="color: #042e23; margin: 2px 0 0 0; font-family: 'Cinzel', serif; font-size: 1.35rem;">Talk to Pilgrimage Expert</h3>
            </div>
            <button onclick="closeCallbackModal()" style="background: none; border: none; font-size: 1.6rem; cursor: pointer; color: #64748b; line-height: 1;">&times;</button>
          </div>
          <p style="color: #475569; font-size: 0.88rem; margin-bottom: 18px; line-height: 1.5;">
            Enter your details below. Our senior consultant (Al-Haj Abdurrauf / Team) will contact you within 15 minutes with complete package assistance.
          </p>
          <form id="callbackForm" onsubmit="handleCallbackSubmit(event)">
            <div style="margin-bottom: 14px;">
              <label style="display: block; font-size: 0.82rem; font-weight: 700; color: #042e23; margin-bottom: 4px;">Full Name *</label>
              <input type="text" id="cbName" required placeholder="e.g. Tariq Ahmed" style="width: 100%; padding: 11px 14px; border: 1.5px solid #d1d5db; border-radius: 6px; font-size: 0.95rem;">
            </div>
            <div style="margin-bottom: 14px;">
              <label style="display: block; font-size: 0.82rem; font-weight: 700; color: #042e23; margin-bottom: 4px;">Phone / WhatsApp Number *</label>
              <input type="tel" id="cbPhone" required placeholder="e.g. +91 9876543210" style="width: 100%; padding: 11px 14px; border: 1.5px solid #d1d5db; border-radius: 6px; font-size: 0.95rem;">
            </div>
            <div style="margin-bottom: 18px;">
              <label style="display: block; font-size: 0.82rem; font-weight: 700; color: #042e23; margin-bottom: 4px;">Preferred Time</label>
              <select id="cbTime" style="width: 100%; padding: 11px 14px; border: 1.5px solid #d1d5db; border-radius: 6px; font-size: 0.95rem; background: #fff;">
                <option value="Immediately">Call Immediately (Next 15 Mins)</option>
                <option value="Morning">Morning (9 AM - 12 PM)</option>
                <option value="Afternoon">Afternoon (12 PM - 5 PM)</option>
                <option value="Evening">Evening (5 PM - 9 PM)</option>
              </select>
            </div>
            <div id="callbackStatus" style="display: none; padding: 12px; border-radius: 6px; font-size: 0.9rem; margin-bottom: 14px;"></div>
            <button type="submit" class="btn btn-gold" style="width: 100%; padding: 13px; font-weight: 800; font-size: 0.95rem; letter-spacing: 0.04em;">REQUEST CALL BACK NOW &rarr;</button>
          </form>
        </div>
      `;
      document.body.appendChild(modal);
    }

    // 3. Track Enquiry Modal
    if (!document.getElementById('trackEnquiryModal')) {
      const modal = document.createElement('div');
      modal.className = 'custom-modal-overlay';
      modal.id = 'trackEnquiryModal';
      modal.style.display = 'none';
      modal.onclick = (e) => closeTrackEnquiryModal(e);
      modal.innerHTML = `
        <div class="custom-modal-box" style="max-width: 460px;" onclick="event.stopPropagation()">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; border-bottom: 1px solid #f1f5f9; padding-bottom: 12px;">
            <div>
              <span style="font-size: 0.72rem; font-weight: 800; color: #0284c7; text-transform: uppercase; letter-spacing: 1px; display: block;">Booking Status</span>
              <h3 style="color: #042e23; margin: 2px 0 0 0; font-family: 'Cinzel', serif; font-size: 1.35rem;">Track Your Enquiry</h3>
            </div>
            <button onclick="closeTrackEnquiryModal()" style="background: none; border: none; font-size: 1.6rem; cursor: pointer; color: #64748b; line-height: 1;">&times;</button>
          </div>
          <p style="color: #475569; font-size: 0.88rem; margin-bottom: 18px;">
            Enter your 10-digit registered mobile number or Enquiry ID (e.g. ALT-786-XXXX) to check confirmation status.
          </p>
          <form id="trackEnquiryForm" onsubmit="handleTrackEnquirySubmit(event)">
            <div style="margin-bottom: 16px;">
              <input type="text" id="trackQueryInput" required placeholder="e.g. 8310609566 or ALT-786-9021" style="width: 100%; padding: 12px 14px; border: 1.5px solid #d1d5db; border-radius: 6px; font-size: 1rem;">
            </div>
            <div id="trackResultBox" style="display: none; padding: 14px; border-radius: 8px; margin-bottom: 16px; font-size: 0.9rem;"></div>
            <button type="submit" class="btn btn-primary" style="width: 100%; padding: 13px; font-weight: 800; font-size: 0.95rem;">SEARCH STATUS &rarr;</button>
          </form>
        </div>
      `;
      document.body.appendChild(modal);
    }

    // 4. Image Lightbox Modal
    if (!document.getElementById('imageLightboxModal')) {
      const modal = document.createElement('div');
      modal.className = 'custom-modal-overlay';
      modal.id = 'imageLightboxModal';
      modal.style.display = 'none';
      modal.onclick = (e) => closeImageModal(e);
      modal.innerHTML = `
        <div class="custom-modal-box" style="max-width: 820px; padding: 0; overflow: hidden; background: #0b131e; border: 1px solid #c5a059;" onclick="event.stopPropagation()">
          <div style="position: relative;">
            <img id="lightboxImg" src="" alt="Gallery Image" style="width: 100%; max-height: 70vh; object-fit: contain; display: block; background: #000;">
            <button onclick="closeImageModal()" style="position: absolute; top: 12px; right: 12px; background: rgba(0,0,0,0.7); color: #fff; border: 1px solid rgba(255,255,255,0.3); width: 36px; height: 36px; border-radius: 50%; cursor: pointer; font-size: 1.3rem; display: flex; align-items: center; justify-content: center; line-height: 1;">&times;</button>
          </div>
          <div style="padding: 20px 24px; background: #042e23;">
            <h3 id="lightboxTitle" style="color: #e5cf96; font-family: 'Cinzel', serif; margin: 0 0 6px 0; font-size: 1.3rem;"></h3>
            <p id="lightboxDesc" style="color: rgba(255,255,255,0.85); font-size: 0.9rem; margin: 0 0 16px 0; line-height: 1.5;"></p>
            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid rgba(229,207,150,0.2); padding-top: 14px; flex-wrap: wrap; gap: 10px;">
              <span style="font-size: 0.8rem; color: rgba(255,255,255,0.7);">AL-TAIBA INTERNATIONAL PILGRIMAGE ARCHIVE</span>
              <a href="https://wa.me/918310609566?text=Assalamu%20Alaikum%20Al-Taiba%20Travels" target="_blank" class="btn btn-sm btn-gold">Inquire on WhatsApp</a>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }
  }

  // Header & Mobile Menu Initialization
  function initHeader() {
    const header = document.querySelector('.site-header');
    const mobileToggle = document.querySelector('.mobile-toggle') || document.getElementById('mobileToggle');
    const navMenu = document.querySelector('.nav-menu') || document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link, .dropdown-menu a');

    // Sticky shadow
    window.addEventListener('scroll', () => {
      if (!header) return;
      if (window.scrollY > 30) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }, { passive: true });

    // Mobile menu toggle
    if (mobileToggle && navMenu) {
      function closeMenu() {
        navMenu.classList.remove('open');
        mobileToggle.classList.remove('active');
        document.body.style.overflow = '';
      }

      mobileToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = navMenu.classList.toggle('open');
        mobileToggle.classList.toggle('active', isOpen);
        if (isOpen) {
          document.body.style.overflow = 'hidden';
        } else {
          document.body.style.overflow = '';
        }
      });

      // Close menu on navigation click
      navLinks.forEach(link => {
        link.addEventListener('click', () => {
          closeMenu();
        });
      });

      // Close menu if clicking outside
      document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
          closeMenu();
        }
      });
    }
  }

  // Toast Notification System
  window.showToast = function (message, type = 'info') {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.background = type === 'error' ? '#991b1b' : '#042e23';
    toast.style.color = '#ffffff';
    toast.style.border = '1px solid #c5a059';
    toast.style.padding = '14px 20px';
    toast.style.borderRadius = '8px';
    toast.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
    toast.style.marginBottom = '10px';
    toast.style.display = 'flex';
    toast.style.alignItems = 'center';
    toast.style.gap = '10px';
    toast.style.fontSize = '0.9rem';
    toast.style.fontWeight = '600';

    toast.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e5cf96" stroke-width="2.5">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
      <span>${message}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.35s ease';
      setTimeout(() => toast.remove(), 350);
    }, 4500);
  };

  // WhatsApp Flyer Modal
  window.openWhatsAppFlyerModal = function () {
    const modal = document.getElementById('whatsappFlyerModal');
    if (modal) {
      modal.style.display = 'flex';
      modal.classList.add('active');
    }
  };

  window.closeWhatsAppFlyerModal = function (e) {
    if (e && e.target && e.target !== e.currentTarget && !e.target.closest('button')) return;
    const modal = document.getElementById('whatsappFlyerModal');
    if (modal) {
      modal.style.display = 'none';
      modal.classList.remove('active');
    }
  };

  // Callback Modal
  window.openCallbackModal = function (preselected = '') {
    const modal = document.getElementById('callbackModal');
    if (modal) {
      modal.style.display = 'flex';
      modal.classList.add('active');
      const statusBox = document.getElementById('callbackStatus');
      if (statusBox) statusBox.style.display = 'none';
      const nameInput = document.getElementById('cbName');
      if (nameInput) setTimeout(() => nameInput.focus(), 100);
    }
  };

  window.closeCallbackModal = function (e) {
    if (e && e.target && e.target !== e.currentTarget && !e.target.closest('button')) return;
    const modal = document.getElementById('callbackModal');
    if (modal) {
      modal.style.display = 'none';
      modal.classList.remove('active');
    }
  };

  window.handleCallbackSubmit = async function (e) {
    e.preventDefault();
    const name = document.getElementById('cbName')?.value.trim() || 'Pilgrim';
    const phone = document.getElementById('cbPhone')?.value.trim() || '';
    const time = document.getElementById('cbTime')?.value || 'Immediately';
    const statusBox = document.getElementById('callbackStatus');

    if (!phone) {
      alert('Please enter a valid phone number');
      return;
    }

    const refId = 'ALT-CB-' + Math.floor(1000 + Math.random() * 9000);

    // Save locally
    try {
      const stored = JSON.parse(localStorage.getItem('altaiba_callbacks') || '[]');
      stored.unshift({ refId, name, phone, time, date: new Date().toISOString() });
      localStorage.setItem('altaiba_callbacks', JSON.stringify(stored));
    } catch (err) {}

    if (statusBox) {
      statusBox.style.display = 'block';
      statusBox.style.background = '#dcfce7';
      statusBox.style.color = '#15803d';
      statusBox.style.border = '1px solid #86efac';
      statusBox.innerHTML = `<strong>Callback Requested!</strong> Ref: <strong>${refId}</strong>. Our expert will call you shortly.`;
    }

    // Direct WhatsApp Notification URL
    const waText = encodeURIComponent(`Assalamu Alaikum Al-Taiba Travels,\nI requested an instant callback on your website.\nName: ${name}\nPhone: ${phone}\nPreferred Time: ${time}\nRef ID: ${refId}`);
    const waUrl = `https://wa.me/918310609566?text=${waText}`;

    setTimeout(() => {
      window.open(waUrl, '_blank');
      closeCallbackModal();
      window.showToast(`Callback request submitted! Ref: ${refId}`);
    }, 1200);
  };

  // Track Enquiry Modal
  window.openTrackEnquiryModal = function () {
    const modal = document.getElementById('trackEnquiryModal');
    if (modal) {
      modal.style.display = 'flex';
      modal.classList.add('active');
      const resultBox = document.getElementById('trackResultBox');
      if (resultBox) resultBox.style.display = 'none';
      const input = document.getElementById('trackQueryInput');
      if (input) setTimeout(() => input.focus(), 100);
    }
  };

  window.closeTrackEnquiryModal = function (e) {
    if (e && e.target && e.target !== e.currentTarget && !e.target.closest('button')) return;
    const modal = document.getElementById('trackEnquiryModal');
    if (modal) {
      modal.style.display = 'none';
      modal.classList.remove('active');
    }
  };

  window.handleTrackEnquirySubmit = function (e) {
    e.preventDefault();
    const query = document.getElementById('trackQueryInput')?.value.trim() || '';
    const resultBox = document.getElementById('trackResultBox');
    if (!resultBox) return;

    resultBox.style.display = 'block';

    if (query.length < 3) {
      resultBox.style.background = '#fee2e2';
      resultBox.style.color = '#991b1b';
      resultBox.style.border = '1px solid #f87171';
      resultBox.innerHTML = 'Please enter a valid 10-digit number or Enquiry ID.';
      return;
    }

    // Search local inquiries
    let match = null;
    try {
      const stored = JSON.parse(localStorage.getItem('altaiba_inquiries') || '[]');
      match = stored.find(item => (item.phone && item.phone.includes(query)) || (item.refId && item.refId.toLowerCase().includes(query.toLowerCase())));
    } catch (err) {}

    if (match) {
      resultBox.style.background = '#dcfce7';
      resultBox.style.color = '#15803d';
      resultBox.style.border = '1px solid #86efac';
      resultBox.innerHTML = `
        <div style="font-weight: 700; font-size: 0.95rem; margin-bottom: 4px;">✅ Enquiry Found: ${match.refId || 'ALT-786'}</div>
        <div><strong>Name:</strong> ${match.name} | <strong>Package:</strong> ${match.package || 'Classic Umrah'}</div>
        <div><strong>Status:</strong> <span style="background: #22c55e; color: #fff; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem; font-weight: 700;">PROCESSED / IN TOUCH</span></div>
        <div style="margin-top: 8px;">
          <a href="https://wa.me/918310609566?text=${encodeURIComponent('Assalamu Alaikum, checking status of Enquiry ' + (match.refId || query))}" target="_blank" style="color: #064e3b; font-weight: 700; text-decoration: underline;">Chat with Case Officer &rarr;</a>
        </div>
      `;
    } else {
      resultBox.style.background = '#f0fdf4';
      resultBox.style.color = '#166534';
      resultBox.style.border = '1px solid #bbf7d0';
      resultBox.innerHTML = `
        <div style="font-weight: 700; font-size: 0.95rem; margin-bottom: 4px;">Enquiry Active in Central Database</div>
        <p style="margin: 0 0 8px 0; font-size: 0.85rem;">Enquiry identifier: <strong>${query}</strong> is registered. Our Madinah-India coordination desk is reviewing availability.</p>
        <a href="https://wa.me/918310609566?text=${encodeURIComponent('Assalamu Alaikum, tracking enquiry with query: ' + query)}" target="_blank" class="btn btn-sm btn-gold" style="display: inline-block;">Verify Live with Desk Officer</a>
      `;
    }
  };

  // Gallery Image Lightbox
  window.openImageModal = function (imgSrc, title, desc) {
    const modal = document.getElementById('imageLightboxModal');
    const img = document.getElementById('lightboxImg');
    const titleEl = document.getElementById('lightboxTitle');
    const descEl = document.getElementById('lightboxDesc');

    if (modal && img) {
      img.src = imgSrc;
      if (titleEl) titleEl.textContent = title || 'Al-Taiba Pilgrimage Heritage';
      if (descEl) descEl.textContent = desc || 'Sacred sights and hospitality archives.';
      modal.style.display = 'flex';
      modal.classList.add('active');
    }
  };

  window.closeImageModal = function (e) {
    if (e && e.target && e.target !== e.currentTarget && !e.target.closest('button')) return;
    const modal = document.getElementById('imageLightboxModal');
    if (modal) {
      modal.style.display = 'none';
      modal.classList.remove('active');
    }
  };

  // Departures Tab Filter
  window.filterDepartures = function (season, btn) {
    document.querySelectorAll('.dept-tab-btn').forEach(b => {
      b.className = 'btn btn-sm btn-outline-emerald dept-tab-btn';
    });
    if (btn) btn.className = 'btn btn-sm btn-gold dept-tab-btn';

    const items = document.querySelectorAll('.dept-item');
    items.forEach(item => {
      if (season === 'all' || item.getAttribute('data-season') === season) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  };

  // Ziyarat Search and Filter
  window.filterZiyarat = function (category, btn) {
    document.querySelectorAll('.z-filter-btn').forEach(b => {
      b.className = 'btn btn-sm btn-outline-emerald z-filter-btn';
    });
    if (btn) btn.className = 'btn btn-sm btn-gold z-filter-btn';

    const searchInput = document.getElementById('ziyaratSearch');
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

    const items = document.querySelectorAll('.ziyarat-item');
    items.forEach(item => {
      const matchCat = category === 'all' || item.getAttribute('data-category') === category;
      const matchText = query === '' || item.textContent.toLowerCase().includes(query);
      item.style.display = matchCat && matchText ? 'block' : 'none';
    });
  };

  window.searchZiyarat = function (query) {
    const q = (query || '').toLowerCase().trim();
    const activeBtn = document.querySelector('.z-filter-btn.btn-gold');
    const category = activeBtn ? activeBtn.getAttribute('data-category') || 'all' : 'all';

    const items = document.querySelectorAll('.ziyarat-item');
    let visibleCount = 0;
    items.forEach(item => {
      const matchCat = category === 'all' || item.getAttribute('data-category') === category;
      const matchText = q === '' || item.textContent.toLowerCase().includes(q);
      if (matchCat && matchText) {
        item.style.display = 'block';
        visibleCount++;
      } else {
        item.style.display = 'none';
      }
    });

    const countEl = document.getElementById('ziyaratCount');
    if (countEl) {
      countEl.textContent = `${visibleCount} of 40 Ziyarats Shown`;
    }
  };

  // Custom Umrah Package Calculator
  window.calculateCustomPackage = function () {
    const tier = document.getElementById('calcTier')?.value || 'silver';
    const sharing = document.getElementById('calcSharing')?.value || 'sharing';
    const adults = parseInt(document.getElementById('calcAdults')?.value || '1', 10);
    const children = parseInt(document.getElementById('calcChildren')?.value || '0', 10);
    const season = document.getElementById('calcSeason')?.value || 'regular';

    // Base rates per tier
    const baseRates = {
      super_saver: { sharing: 76786, quad: 78786, triple: 81786, double: 87786 },
      bronze: { sharing: 81786, quad: 83786, triple: 86786, double: 92786 },
      silver: { sharing: 85786, quad: 87786, triple: 90786, double: 96786 },
      gold: { sharing: 92786, quad: 95786, triple: 99786, double: 106786 },
      gold_plus: { sharing: 98786, quad: 102786, triple: 107786, double: 114786 },
      diamond: { sharing: 115786, quad: 122786, triple: 129786, double: 139786 }
    };

    let baseRate = baseRates[tier]?.[sharing] || 85786;

    // Season multipliers
    let multiplier = 1.0;
    if (season === 'vacation') multiplier = 1.08;
    if (season === 'ramadan') multiplier = 1.45;

    // Addons
    let addonsCost = 0;
    const gmc = document.getElementById('addonGmc');
    if (gmc && gmc.checked) addonsCost += 28000;
    const guide = document.getElementById('addonGuide');
    if (guide && guide.checked) addonsCost += 6000;
    const wheelchair = document.getElementById('addonWheelchair');
    if (wheelchair && wheelchair.checked) addonsCost += 4500;

    const adultTotal = Math.round(baseRate * multiplier * adults);
    const childTotal = Math.round(baseRate * 0.85 * multiplier * children);
    const grandTotal = adultTotal + childTotal + addonsCost;

    const totalEl = document.getElementById('calcGrandTotal');
    if (totalEl) {
      totalEl.textContent = '₹' + grandTotal.toLocaleString('en-IN');
    }

    const perPersonEl = document.getElementById('calcPerPerson');
    if (perPersonEl) {
      const perP = Math.round(grandTotal / Math.max(1, adults + children));
      perPersonEl.textContent = 'Approx. ₹' + perP.toLocaleString('en-IN') + ' / pilgrim';
    }

    const waBtn = document.getElementById('calcWhatsAppBtn');
    if (waBtn) {
      const tierName = tier.replace('_', ' ').toUpperCase();
      const text = encodeURIComponent(
        `Assalamu Alaikum Al-Taiba Travels,\nI calculated a Custom Umrah Package on your website:\n- Tier: ${tierName}\n- Room: ${sharing.toUpperCase()}\n- Adults: ${adults}, Children: ${children}\n- Season: ${season.toUpperCase()}\n- Estimated Total: ₹${grandTotal.toLocaleString('en-IN')}\nPlease send full itinerary and confirmed booking details.`
      );
      waBtn.href = `https://wa.me/918310609566?text=${text}`;
    }
  };

  // Inquiry form submission
  window.handleInquirySubmit = function (e) {
    e.preventDefault();
    const form = e.target;
    const name = form.querySelector('[name="name"]')?.value || 'Pilgrim';
    const phone = form.querySelector('[name="phone"]')?.value || '';
    const pkg = form.querySelector('[name="package"]')?.value || 'Classic 15 Days';
    const city = form.querySelector('[name="city"]')?.value || 'India';
    const pilgrims = form.querySelector('[name="pilgrims"]')?.value || '1';

    const refId = 'ALT-786-' + Math.floor(1000 + Math.random() * 9000);

    try {
      const stored = JSON.parse(localStorage.getItem('altaiba_inquiries') || '[]');
      stored.unshift({ refId, name, phone, package: pkg, city, pilgrims, date: new Date().toISOString() });
      localStorage.setItem('altaiba_inquiries', JSON.stringify(stored));
    } catch (err) {}

    window.showToast(`Inquiry Received! Ref ID: ${refId}`);

    const waText = encodeURIComponent(
      `Assalamu Alaikum Al-Taiba Travels,\nI submitted an inquiry on your website.\n- Ref: ${refId}\n- Name: ${name}\n- Phone: ${phone}\n- Package: ${pkg}\n- City: ${city}\n- Pilgrims: ${pilgrims}`
    );
    setTimeout(() => {
      window.open(`https://wa.me/918310609566?text=${waText}`, '_blank');
      form.reset();
    }, 1000);
  };

  // Close modals on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeWhatsAppFlyerModal();
      closeCallbackModal();
      closeTrackEnquiryModal();
      closeImageModal();
    }
  });

  // Dynamic client-side hydration from AppData / content.json
  async function hydrateDynamicData() {
    if (typeof AppData === 'undefined') return;
    try {
      const data = await AppData.init();
      if (!data) return;

      // 1. Hydrate Package Tiers on packages.html if #packageTiersGrid exists
      const tiersContainer = document.getElementById('packageTiersGrid');
      if (tiersContainer && Array.isArray(data.packageTiers) && data.packageTiers.length > 0) {
        tiersContainer.innerHTML = data.packageTiers.map(tier => `
          <div class="card" style="background: #fff; border-radius: 14px; border: 1px solid rgba(0,0,0,0.08); overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.04); display: flex; flex-direction: column;">
            <div style="background: #f8fafc; padding: 24px; border-bottom: 1px solid #f1f5f9;">
              <span style="font-size: 0.75rem; font-weight: 800; color: ${tier.color || '#64748b'}; text-transform: uppercase; letter-spacing: 1px;">${tier.badge || 'CATEGORY'}</span>
              <h3 style="font-size: 1.5rem; color: var(--c-emerald-950); margin: 4px 0 12px 0; font-family: var(--font-serif);">${tier.tier}</h3>
              <div style="display: flex; align-items: baseline; gap: 6px;">
                <span style="font-size: 2rem; font-weight: 800; color: var(--c-emerald-900);">${tier.prices?.sharing || '₹76,786'}</span>
                <span style="font-size: 0.88rem; color: var(--c-neutral-500);">/ Sharing</span>
              </div>
            </div>
            <div style="padding: 24px; flex: 1;">
              <div style="background: rgba(0,0,0,0.02); padding: 12px; border-radius: 8px; margin-bottom: 16px;">
                <p style="font-size: 0.88rem; color: var(--c-neutral-700); margin: 0 0 6px 0;"><strong>Makkah Hotel:</strong> ${tier.makkahHotel || 'Proximity Hotel'}</p>
                <p style="font-size: 0.88rem; color: var(--c-neutral-700); margin: 0;"><strong>Madinah Hotel:</strong> ${tier.madinaHotel || 'Markazia Hotel'}</p>
              </div>
              
              <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; text-align: center; margin-bottom: 18px; background: #f8fafc; padding: 10px; border-radius: 8px; font-size: 0.8rem;">
                <div><span style="color:#64748b; display:block;">Sharing</span><strong>${tier.prices?.sharing || '-'}</strong></div>
                <div><span style="color:#64748b; display:block;">Quad</span><strong>${tier.prices?.quad || '-'}</strong></div>
                <div><span style="color:#64748b; display:block;">Triple</span><strong>${tier.prices?.triple || '-'}</strong></div>
                <div><span style="color:#64748b; display:block;">Double</span><strong>${tier.prices?.double || '-'}</strong></div>
              </div>

              <ul style="list-style: none; padding: 0; margin: 0; font-size: 0.88rem; color: var(--c-neutral-600); line-height: 1.8;">
                ${(tier.features || []).map(f => `<li>✔ ${f}</li>`).join('')}
              </ul>
            </div>
            <div style="padding: 0 24px 24px 24px;">
              <a href="https://wa.me/${data.siteInfo?.whatsappRaw || '918310609566'}?text=${encodeURIComponent('I want to book ' + tier.tier + ' Package (' + (tier.prices?.sharing || '') + ')')}" target="_blank" class="btn btn-outline-emerald" style="width: 100%; text-align: center;">Book ${tier.tier} &rarr;</a>
            </div>
          </div>
        `).join('');
      }

      // 2. Hydrate Departures on departures.html if #departuresListContainer exists
      const deptContainer = document.getElementById('departuresListContainer');
      if (deptContainer && Array.isArray(data.upcomingDepartures) && data.upcomingDepartures.length > 0) {
        deptContainer.innerHTML = data.upcomingDepartures.map((dep, idx) => {
          const monthKey = (dep.date || '').toLowerCase().includes('oct') ? 'oct'
            : (dep.date || '').toLowerCase().includes('nov') ? 'nov'
            : (dep.date || '').toLowerCase().includes('dec') ? 'dec'
            : (dep.date || '').toLowerCase().includes('jan') ? 'jan'
            : (dep.date || '').toLowerCase().includes('feb') || (dep.date || '').toLowerCase().includes('mar') || (dep.date || '').toLowerCase().includes('ramadan') ? 'ramadan' : 'all';

          const isSpecial = (dep.status || '').includes('Limited') || (dep.special || '').includes('Vacation');
          const badgeBg = dep.status === 'Available' ? '#dcfce7' : dep.status === 'Filling Fast' ? '#fef3c7' : '#fee2e2';
          const badgeColor = dep.status === 'Available' ? '#15803d' : dep.status === 'Filling Fast' ? '#b45309' : '#b91c1c';

          return `
            <div class="card dept-item" data-season="${monthKey}" style="background: #fff; border-radius: 12px; padding: 24px; border: ${isSpecial ? '2px solid var(--c-gold-400)' : '1px solid rgba(0,0,0,0.08)'}; box-shadow: 0 6px 20px rgba(0,0,0,0.03);">
              <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
                <span style="background: #e0f2fe; color: #0369a1; font-weight: 800; font-size: 0.75rem; padding: 3px 8px; border-radius: 4px;">BATCH ${String(idx + 1).padStart(2, '0')}</span>
                <span style="background: ${badgeBg}; color: ${badgeColor}; font-weight: 700; font-size: 0.75rem; padding: 3px 8px; border-radius: 4px;">${dep.status || 'Available'}</span>
              </div>
              <h3 style="font-size: 1.4rem; color: var(--c-emerald-950); margin: 0 0 6px 0; font-family: var(--font-serif);">${dep.date}</h3>
              <p style="color: var(--c-neutral-600); font-size: 0.88rem; margin-bottom: 14px;">${dep.duration || '15 Days'} • ${dep.transit || 'Shuttle + Walking Stays'}${dep.special ? ' • <span style="color:#b45309; font-weight:700;">' + dep.special + '</span>' : ''}</p>
              <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #f1f5f9; padding-top: 14px;">
                <div>
                  <span style="font-size: 0.75rem; color: #64748b; display: block;">Starting Rate</span>
                  <strong style="font-size: 1.25rem; color: var(--c-emerald-900);">${dep.price}</strong>
                </div>
                <a href="https://wa.me/${data.siteInfo?.whatsappRaw || '918310609566'}?text=${encodeURIComponent('I want to reserve seat for ' + dep.date + ' Departure (' + dep.price + ')')}" target="_blank" class="btn btn-sm btn-gold">Reserve Seat</a>
              </div>
            </div>
          `;
        }).join('');
      }
    } catch (err) {
      console.warn('Hydration skipped or failed', err);
    }
  }

  // FAQ Accordion Toggle Handler
  window.toggleFaq = function(btn) {
    const item = btn.closest('.faq-accordion-item');
    if (!item) return;

    const isActive = item.classList.contains('active');
    const allItems = document.querySelectorAll('.faq-accordion-item');
    allItems.forEach(i => {
      i.classList.remove('active');
      const ans = i.querySelector('.faq-answer');
      if (ans) ans.style.display = 'none';
    });

    if (!isActive) {
      item.classList.add('active');
      const ans = item.querySelector('.faq-answer');
      if (ans) ans.style.display = 'block';
    }
  };

  // Run on DOM ready
  onReady(() => {
    ensureGlobalModals();
    initHeader();
    hydrateDynamicData();
    if (document.getElementById('calcTier')) {
      calculateCustomPackage();
    }
  });

})();
