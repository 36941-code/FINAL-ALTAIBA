/**
 * AL-TAIBA INTERNATIONAL TOURS & TRAVELS
 * Admin CMS Controller - Full Package, Tier & Departure Management Suite
 */

let currentData = null;
let isAuthenticated = false;

document.addEventListener('DOMContentLoaded', async () => {
  // Check auth session
  const token = sessionStorage.getItem('altaiba_admin_auth');
  if (token === 'altaiba786') {
    isAuthenticated = true;
    hideLoginOverlay();
  }

  // Load data
  currentData = await AppData.init();
  if (currentData) {
    initAdminUI();
  }

  // Login form handler
  const loginForm = document.getElementById('adminLoginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const pwd = document.getElementById('adminPassword').value;
      if (pwd === 'altaiba786') {
        sessionStorage.setItem('altaiba_admin_auth', 'altaiba786');
        isAuthenticated = true;
        hideLoginOverlay();
        initAdminUI();
      } else {
        alert('Incorrect admin password. (Default is: altaiba786)');
      }
    });
  }
});

function hideLoginOverlay() {
  const overlay = document.getElementById('adminLoginOverlay');
  if (overlay) overlay.style.display = 'none';
}

function initAdminUI() {
  renderOverviewStats();
  renderPackagesTable();
  renderTiersTable();
  renderDeparturesTable();
  renderZiyaratTable();
  renderGalleryGrid();
  renderTestimonialsTable();
  renderContactForm();
  renderInquiriesTable();
  initAdminTabs();
}

function initAdminTabs() {
  const tabBtns = document.querySelectorAll('.admin-nav-bar .admin-tab-btn');
  const sections = document.querySelectorAll('.admin-tab-section');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      sections.forEach(s => s.style.display = 'none');

      btn.classList.add('active');
      const targetId = btn.getAttribute('data-target');
      const targetSection = document.getElementById(targetId);
      if (targetSection) targetSection.style.display = 'block';
    });
  });
}

window.switchPackageSubtab = function(tabKey, btnElement) {
  const buttons = document.querySelectorAll('.subtab-btn');
  buttons.forEach(b => b.classList.remove('active'));
  if (btnElement) btnElement.classList.add('active');

  const panes = document.querySelectorAll('.package-subtab-pane');
  panes.forEach(p => p.style.display = 'none');

  if (tabKey === 'mainPackages') {
    const pane = document.getElementById('subtabMainPackages');
    if (pane) pane.style.display = 'block';
  } else if (tabKey === 'tierPackages') {
    const pane = document.getElementById('subtabTierPackages');
    if (pane) pane.style.display = 'block';
  } else if (tabKey === 'departureBatches') {
    const pane = document.getElementById('subtabDepartureBatches');
    if (pane) pane.style.display = 'block';
  }
};

function renderOverviewStats() {
  if (!currentData) return;
  document.getElementById('statPackagesCount').textContent = (currentData.packages || []).length;
  document.getElementById('statZiyaratCount').textContent = (currentData.madina40Ziyarats || []).length;
  document.getElementById('statGalleryCount').textContent = (currentData.gallery || []).length;
  document.getElementById('statInquiriesCount').textContent = (currentData.inquiries || []).length;
}

// =============================================================
// 1. MAIN PACKAGES (Umrah, Hajj, Ramadan, Ziyarat)
// =============================================================
function renderPackagesTable() {
  const tbody = document.getElementById('packagesTableBody');
  if (!tbody || !currentData) return;

  const pkgs = currentData.packages || [];
  if (pkgs.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 24px; color:#888;">No packages created yet. Click "+ Add New Package" to get started.</td></tr>`;
    return;
  }

  tbody.innerHTML = pkgs.map((pkg, idx) => `
    <tr>
      <td data-label="Package Title & Category">
        <strong style="color: var(--c-emerald-950); font-size: 0.95rem;">${pkg.title}</strong>
        <div style="font-size: 0.75rem; color:#64748b; margin-top: 3px;">
          Type: <span style="text-transform: uppercase; font-weight:700; color:var(--c-emerald-800);">${pkg.type || 'Umrah'}</span>
          ${pkg.featured ? ' • <span class="admin-badge admin-badge-emerald">FEATURED</span>' : ''}
        </div>
      </td>
      <td data-label="Duration & Dates">
        <strong>${pkg.duration || '15 Days'}</strong>
        <div style="font-size: 0.75rem; color:#64748b;">${pkg.dates || 'Monthly'}</div>
      </td>
      <td data-label="Starting Price">
        <strong style="color: var(--c-emerald-900); font-size: 1rem;">${pkg.price || 'Contact for rates'}</strong>
        <div style="font-size: 0.72rem; color:#64748b;">${pkg.priceNote || ''}</div>
      </td>
      <td data-label="Hotels (Makkah / Madinah)" class="admin-table-hotels">
        <div><strong>Makkah:</strong> ${pkg.hotelMakkah || 'Available'}</div>
        <div><strong>Madinah:</strong> ${pkg.hotelMadinah || 'Available'}</div>
      </td>
      <td data-label="Badge / Status">
        <span class="admin-badge admin-badge-gold">${pkg.badge || 'SPECIAL'}</span>
      </td>
      <td data-label="Actions" class="admin-table-actions">
        <div class="admin-action-btns">
          <button class="btn btn-outline-emerald" style="padding: 6px 12px; font-size: 0.75rem;" onclick="openPackageModal(${idx})">Edit</button>
          <button class="btn" style="padding: 6px 12px; font-size: 0.75rem; color: #dc2626; border: 1px solid #dc2626;" onclick="deletePackage(${idx})">Delete</button>
        </div>
      </td>
    </tr>
  `).join('');
}

window.openPackageModal = function(idx = -1) {
  const modal = document.getElementById('packageModal');
  const titleElem = document.getElementById('pkgModalTitle');
  const editIndexElem = document.getElementById('pkgEditIndex');
  const itineraryContainer = document.getElementById('pkgItineraryContainer');

  editIndexElem.value = idx;
  itineraryContainer.innerHTML = '';

  if (idx >= 0 && currentData.packages && currentData.packages[idx]) {
    const pkg = currentData.packages[idx];
    titleElem.textContent = `Edit Package: ${pkg.title}`;

    document.getElementById('pkgTitle').value = pkg.title || '';
    document.getElementById('pkgType').value = pkg.type || 'umrah';
    document.getElementById('pkgBadge').value = pkg.badge || '';
    document.getElementById('pkgDuration').value = pkg.duration || '';
    document.getElementById('pkgDepartureCity').value = pkg.departureCity || '';
    document.getElementById('pkgDates').value = pkg.dates || '';
    document.getElementById('pkgFeatured').checked = !!pkg.featured;

    document.getElementById('pkgPrice').value = pkg.price || '';
    document.getElementById('pkgPriceNote').value = pkg.priceNote || '';

    // Room sharing rates
    const rates = pkg.rates || {};
    document.getElementById('pkgPriceSharing').value = rates.sharing || (pkg.prices && pkg.prices.sharing) || '';
    document.getElementById('pkgPriceQuad').value = rates.quad || (pkg.prices && pkg.prices.quad) || '';
    document.getElementById('pkgPriceTriple').value = rates.triple || (pkg.prices && pkg.prices.triple) || '';
    document.getElementById('pkgPriceDouble').value = rates.double || (pkg.prices && pkg.prices.double) || '';

    document.getElementById('pkgHotelMakkah').value = pkg.hotelMakkah || '';
    document.getElementById('pkgHotelMadinah').value = pkg.hotelMadinah || '';
    document.getElementById('pkgFood').value = pkg.food || '';
    document.getElementById('pkgTransportation').value = pkg.transportation || '';
    document.getElementById('pkgVisa').value = pkg.visa || '';

    document.getElementById('pkgImage').value = pkg.image || 'assets/images/makkah-hero.jpg';
    document.getElementById('pkgImageSelect').value = pkg.image || '';

    document.getElementById('pkgInclusions').value = Array.isArray(pkg.inclusions) ? pkg.inclusions.join('\n') : (pkg.inclusions || '');
    document.getElementById('pkgExclusions').value = Array.isArray(pkg.exclusions) ? pkg.exclusions.join('\n') : (pkg.exclusions || '');

    // Itinerary
    if (Array.isArray(pkg.itinerary) && pkg.itinerary.length > 0) {
      pkg.itinerary.forEach(item => {
        addItineraryDay(item.day || '', item.title || '', item.desc || '');
      });
    } else {
      addItineraryDay('Day 01', 'Departure & Arrival', 'Airport departure, transfer to hotel, check-in.');
    }
  } else {
    titleElem.textContent = 'Create New Pilgrimage Package';
    document.getElementById('pkgTitle').value = '';
    document.getElementById('pkgType').value = 'umrah';
    document.getElementById('pkgBadge').value = 'NEW PACKAGE';
    document.getElementById('pkgDuration').value = '15 Days / 14 Nights';
    document.getElementById('pkgDepartureCity').value = 'Flexible Major Hubs';
    document.getElementById('pkgDates').value = 'Monthly Departures';
    document.getElementById('pkgFeatured').checked = false;

    document.getElementById('pkgPrice').value = '₹79,786';
    document.getElementById('pkgPriceNote').value = 'Per Pilgrim on Quad / Sharing Basis';

    document.getElementById('pkgPriceSharing').value = '₹79,786';
    document.getElementById('pkgPriceQuad').value = '₹81,786';
    document.getElementById('pkgPriceTriple').value = '₹84,786';
    document.getElementById('pkgPriceDouble').value = '₹91,786';

    document.getElementById('pkgHotelMakkah').value = 'Dare Hasan / Similar (1800m with 24x7 Shuttle)';
    document.getElementById('pkgHotelMadinah').value = 'Fursan Al Ghad / Similar (Shuttle Service)';
    document.getElementById('pkgFood').value = '3 Indian Buffet Meals Daily (Breakfast, Lunch, Dinner)';
    document.getElementById('pkgTransportation').value = 'Luxury AC Coach & Airport Transit';
    document.getElementById('pkgVisa').value = 'Saudi Umrah Visa & Pilgrimage Medical Insurance Included';

    document.getElementById('pkgImage').value = 'assets/images/makkah-hero.jpg';
    document.getElementById('pkgImageSelect').value = 'assets/images/makkah-hero.jpg';

    document.getElementById('pkgInclusions').value = [
      'Direct Air Ticket (Roundtrip)',
      '3 Indian Meals Buffet Daily',
      '40 Madina Special Ziyarats',
      'Saudi Umrah Visa & Insurance',
      '5L Zamzam Can Included'
    ].join('\n');

    document.getElementById('pkgExclusions').value = [
      'Personal shopping and excess baggage',
      'Room service'
    ].join('\n');

    addItineraryDay('Day 01', 'Departure & Holy Arrival', 'Board scheduled flight, arrive in Jeddah/Madinah, hotel check-in.');
    addItineraryDay('Day 02-07', 'Makkah Devotion & Ziyarat', 'Perform Umrah rituals, daily prayers at Kaaba, scholar-led historical Ziyarat.');
    addItineraryDay('Day 08-14', 'Madinah Radiant Days & 40 Ziyarat', 'Stay near Prophet Mosque, comprehensive 40 Madina Special Ziyarats tour.');
    addItineraryDay('Day 15', 'Wada & Safe Flight Home', 'Farewell Tawaf/Salam, Zamzam collection, transfer to airport for return.');
  }

  modal.style.display = 'flex';
};

window.closePackageModal = function() {
  const modal = document.getElementById('packageModal');
  if (modal) modal.style.display = 'none';
};

window.applyImagePreset = function(val) {
  if (val) {
    document.getElementById('pkgImage').value = val;
  }
};

window.addItineraryDay = function(day = '', title = '', desc = '') {
  const container = document.getElementById('pkgItineraryContainer');
  const box = document.createElement('div');
  box.className = 'itinerary-item-box';
  box.innerHTML = `
    <button type="button" class="itinerary-remove-btn" onclick="this.parentElement.remove()">Remove</button>
    <div class="admin-form-grid admin-itinerary-row-grid" style="margin-bottom: 8px;">
      <div>
        <label class="admin-label">Day Range</label>
        <input type="text" class="admin-input itin-day" placeholder="e.g. Day 01" value="${day}">
      </div>
      <div>
        <label class="admin-label">Phase / Title</label>
        <input type="text" class="admin-input itin-title" placeholder="e.g. Arrival in Jeddah & First Umrah" value="${title}">
      </div>
    </div>
    <div>
      <label class="admin-label">Description / Rituals</label>
      <input type="text" class="admin-input itin-desc" placeholder="Brief description of the day's events" value="${desc}">
    </div>
  `;
  container.appendChild(box);
};

window.savePackageData = async function() {
  const title = document.getElementById('pkgTitle').value.trim();
  if (!title) {
    alert('Please enter a Package Title.');
    return;
  }

  const idx = parseInt(document.getElementById('pkgEditIndex').value, 10);
  const type = document.getElementById('pkgType').value;
  const badge = document.getElementById('pkgBadge').value.trim();
  const duration = document.getElementById('pkgDuration').value.trim();
  const departureCity = document.getElementById('pkgDepartureCity').value.trim();
  const dates = document.getElementById('pkgDates').value.trim();
  const featured = document.getElementById('pkgFeatured').checked;

  const price = document.getElementById('pkgPrice').value.trim();
  const priceNote = document.getElementById('pkgPriceNote').value.trim();

  const rates = {
    sharing: document.getElementById('pkgPriceSharing').value.trim(),
    quad: document.getElementById('pkgPriceQuad').value.trim(),
    triple: document.getElementById('pkgPriceTriple').value.trim(),
    double: document.getElementById('pkgPriceDouble').value.trim()
  };

  const hotelMakkah = document.getElementById('pkgHotelMakkah').value.trim();
  const hotelMadinah = document.getElementById('pkgHotelMadinah').value.trim();
  const food = document.getElementById('pkgFood').value.trim();
  const transportation = document.getElementById('pkgTransportation').value.trim();
  const visa = document.getElementById('pkgVisa').value.trim();
  const image = document.getElementById('pkgImage').value.trim() || 'assets/images/makkah-hero.jpg';

  const inclusions = document.getElementById('pkgInclusions').value
    .split('\n')
    .map(s => s.trim())
    .filter(Boolean);

  const exclusions = document.getElementById('pkgExclusions').value
    .split('\n')
    .map(s => s.trim())
    .filter(Boolean);

  // Collect Itinerary
  const itinerary = [];
  const itinBoxes = document.querySelectorAll('#pkgItineraryContainer .itinerary-item-box');
  itinBoxes.forEach(box => {
    const day = box.querySelector('.itin-day').value.trim();
    const t = box.querySelector('.itin-title').value.trim();
    const d = box.querySelector('.itin-desc').value.trim();
    if (day || t || d) {
      itinerary.push({ day, title: t, desc: d });
    }
  });

  const packageObj = {
    id: idx >= 0 && currentData.packages[idx] ? currentData.packages[idx].id : ('pkg-' + Date.now()),
    type,
    badge,
    featured,
    title,
    duration,
    departureCity,
    dates,
    price,
    priceNote,
    hotelMakkah,
    hotelMadinah,
    roomSharing: 'Quad / Triple / Double / Sharing',
    food,
    transportation,
    visa,
    image,
    inclusions,
    exclusions,
    itinerary,
    rates
  };

  if (!Array.isArray(currentData.packages)) currentData.packages = [];

  if (idx >= 0 && idx < currentData.packages.length) {
    currentData.packages[idx] = packageObj;
  } else {
    currentData.packages.unshift(packageObj);
  }

  closePackageModal();
  await saveAndRefresh('Package saved successfully!');
};

window.deletePackage = function(idx) {
  if (confirm(`Are you sure you want to delete "${currentData.packages[idx].title}"?`)) {
    currentData.packages.splice(idx, 1);
    saveAndRefresh('Package deleted successfully.');
  }
};


// =============================================================
// 2. 6 UMRAH CATEGORIES TIERS (Super Saver, Bronze, Silver, Gold, Gold+, Diamond)
// =============================================================
function renderTiersTable() {
  const tbody = document.getElementById('tiersTableBody');
  if (!tbody || !currentData) return;

  const tiers = currentData.packageTiers || [];
  if (tiers.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 24px; color:#888;">No package tiers defined.</td></tr>`;
    return;
  }

  tbody.innerHTML = tiers.map((tier, idx) => `
    <tr>
      <td data-label="Tier Name & Badge">
        <strong style="color: var(--c-emerald-950); font-size: 1rem;">${tier.tier}</strong>
        <div style="margin-top: 4px;">
          <span class="admin-badge admin-badge-gold" style="background:${tier.color ? tier.color + '22' : '#fef3c7'}; color:${tier.color || '#92400e'};">${tier.badge || 'STANDARD'}</span>
        </div>
      </td>
      <td data-label="Makkah Hotel & Dist" style="font-size: 0.85rem;">
        <div>${tier.makkahHotel || '-'}</div>
        <small style="color: #64748b;">${tier.distanceMakkah || ''}</small>
      </td>
      <td data-label="Madinah Hotel & Dist" style="font-size: 0.85rem;">
        <div>${tier.madinaHotel || '-'}</div>
        <small style="color: #64748b;">${tier.distanceMadina || ''}</small>
      </td>
      <td data-label="Sharing / Quad Rates">
        <div><strong>Sharing:</strong> ${tier.prices?.sharing || '-'}</div>
        <div><strong>Quad:</strong> ${tier.prices?.quad || '-'}</div>
      </td>
      <td data-label="Triple / Double Rates">
        <div><strong>Triple:</strong> ${tier.prices?.triple || '-'}</div>
        <div><strong>Double:</strong> ${tier.prices?.double || '-'}</div>
      </td>
      <td data-label="Actions" class="admin-table-actions">
        <div class="admin-action-btns">
          <button class="btn btn-outline-emerald" style="padding: 6px 14px; font-size: 0.78rem;" onclick="openTierModal(${idx})">Edit Tier</button>
        </div>
      </td>
    </tr>
  `).join('');
}

window.openTierModal = function(idx) {
  const modal = document.getElementById('tierModal');
  const titleElem = document.getElementById('tierModalTitle');
  const editIndexElem = document.getElementById('tierEditIndex');

  editIndexElem.value = idx;
  const tier = currentData.packageTiers[idx];
  if (!tier) return;

  titleElem.textContent = `Edit Umrah Tier: ${tier.tier}`;
  document.getElementById('tierName').value = tier.tier || '';
  document.getElementById('tierBadge').value = tier.badge || '';
  document.getElementById('tierMakkahHotel').value = tier.makkahHotel || '';
  document.getElementById('tierDistanceMakkah').value = tier.distanceMakkah || '';
  document.getElementById('tierMadinaHotel').value = tier.madinaHotel || '';
  document.getElementById('tierDistanceMadina').value = tier.distanceMadina || '';

  const p = tier.prices || {};
  document.getElementById('tierPriceSharing').value = p.sharing || '';
  document.getElementById('tierPriceQuad').value = p.quad || '';
  document.getElementById('tierPriceTriple').value = p.triple || '';
  document.getElementById('tierPriceDouble').value = p.double || '';

  document.getElementById('tierFeatures').value = Array.isArray(tier.features) ? tier.features.join('\n') : '';

  modal.style.display = 'flex';
};

window.closeTierModal = function() {
  const modal = document.getElementById('tierModal');
  if (modal) modal.style.display = 'none';
};

window.saveTierData = async function() {
  const idx = parseInt(document.getElementById('tierEditIndex').value, 10);
  if (idx < 0 || !currentData.packageTiers || !currentData.packageTiers[idx]) return;

  const tier = currentData.packageTiers[idx];
  tier.tier = document.getElementById('tierName').value.trim();
  tier.badge = document.getElementById('tierBadge').value.trim();
  tier.makkahHotel = document.getElementById('tierMakkahHotel').value.trim();
  tier.distanceMakkah = document.getElementById('tierDistanceMakkah').value.trim();
  tier.madinaHotel = document.getElementById('tierMadinaHotel').value.trim();
  tier.distanceMadina = document.getElementById('tierDistanceMadina').value.trim();

  tier.prices = {
    sharing: document.getElementById('tierPriceSharing').value.trim(),
    quad: document.getElementById('tierPriceQuad').value.trim(),
    triple: document.getElementById('tierPriceTriple').value.trim(),
    double: document.getElementById('tierPriceDouble').value.trim()
  };

  tier.features = document.getElementById('tierFeatures').value
    .split('\n')
    .map(s => s.trim())
    .filter(Boolean);

  closeTierModal();
  await saveAndRefresh(`Tier "${tier.tier}" updated successfully!`);
};


// =============================================================
// 3. UPCOMING DEPARTURES BATCHES
// =============================================================
function renderDeparturesTable() {
  const tbody = document.getElementById('departuresTableBody');
  if (!tbody || !currentData) return;

  const deps = currentData.upcomingDepartures || [];
  if (deps.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 24px; color:#888;">No departure batches recorded.</td></tr>`;
    return;
  }

  tbody.innerHTML = deps.map((dep, idx) => `
    <tr>
      <td data-label="Departure Date & Batch"><strong style="color: var(--c-emerald-950); font-size: 0.95rem;">${dep.date}</strong></td>
      <td data-label="Duration"><strong>${dep.duration || '15D'}</strong></td>
      <td data-label="Starting Price"><strong style="color: var(--c-emerald-900); font-size: 1rem;">${dep.price}</strong></td>
      <td data-label="Transit / Hotel" style="font-size: 0.85rem;">${dep.transit || 'Shuttle + Walking'}</td>
      <td data-label="Special Feature" style="font-size: 0.82rem; color: #b45309;">${dep.special || '-'}</td>
      <td data-label="Status">
        <span class="admin-badge ${dep.status === 'Available' ? 'admin-badge-emerald' : dep.status === 'Filling Fast' ? 'admin-badge-gold' : 'admin-badge-blue'}">
          ${dep.status || 'Available'}
        </span>
      </td>
      <td data-label="Actions" class="admin-table-actions">
        <div class="admin-action-btns">
          <button class="btn btn-outline-emerald" style="padding: 4px 10px; font-size: 0.75rem;" onclick="openDepartureModal(${idx})">Edit</button>
          <button class="btn" style="padding: 4px 10px; font-size: 0.75rem; color: #dc2626; border: 1px solid #dc2626;" onclick="deleteDeparture(${idx})">Delete</button>
        </div>
      </td>
    </tr>
  `).join('');
}

window.openDepartureModal = function(idx = -1) {
  const modal = document.getElementById('departureModal');
  const titleElem = document.getElementById('departureModalTitle');
  const editIndexElem = document.getElementById('departureEditIndex');

  editIndexElem.value = idx;

  if (idx >= 0 && currentData.upcomingDepartures && currentData.upcomingDepartures[idx]) {
    const dep = currentData.upcomingDepartures[idx];
    titleElem.textContent = `Edit Departure: ${dep.date}`;
    document.getElementById('depDate').value = dep.date || '';
    document.getElementById('depPrice').value = dep.price || '';
    document.getElementById('depDuration').value = dep.duration || '15D';
    document.getElementById('depTransit').value = dep.transit || '';
    document.getElementById('depSpecial').value = dep.special || '';
    document.getElementById('depStatus').value = dep.status || 'Available';
  } else {
    titleElem.textContent = 'Add New Departure Batch';
    document.getElementById('depDate').value = '';
    document.getElementById('depPrice').value = '₹79,786';
    document.getElementById('depDuration').value = '15D';
    document.getElementById('depTransit').value = 'Shuttle + Walking';
    document.getElementById('depSpecial').value = '';
    document.getElementById('depStatus').value = 'Available';
  }

  modal.style.display = 'flex';
};

window.closeDepartureModal = function() {
  const modal = document.getElementById('departureModal');
  if (modal) modal.style.display = 'none';
};

window.saveDepartureData = async function() {
  const date = document.getElementById('depDate').value.trim();
  const price = document.getElementById('depPrice').value.trim();
  if (!date || !price) {
    alert('Please provide both Departure Date and Starting Price.');
    return;
  }

  const idx = parseInt(document.getElementById('departureEditIndex').value, 10);
  const depObj = {
    id: idx >= 0 && currentData.upcomingDepartures[idx] ? currentData.upcomingDepartures[idx].id : Date.now(),
    date,
    price,
    duration: document.getElementById('depDuration').value.trim() || '15D',
    transit: document.getElementById('depTransit').value.trim(),
    special: document.getElementById('depSpecial').value.trim(),
    status: document.getElementById('depStatus').value
  };

  if (!Array.isArray(currentData.upcomingDepartures)) currentData.upcomingDepartures = [];

  if (idx >= 0 && idx < currentData.upcomingDepartures.length) {
    currentData.upcomingDepartures[idx] = depObj;
  } else {
    currentData.upcomingDepartures.push(depObj);
  }

  closeDepartureModal();
  await saveAndRefresh('Departure batch updated successfully!');
};

window.deleteDeparture = function(idx) {
  if (confirm(`Delete departure batch "${currentData.upcomingDepartures[idx].date}"?`)) {
    currentData.upcomingDepartures.splice(idx, 1);
    saveAndRefresh('Departure batch removed.');
  }
};


// =============================================================
// 4. 40 MADINA ZIYARATS DATABASE
// =============================================================
function renderZiyaratTable() {
  const tbody = document.getElementById('ziyaratTableBody');
  if (!tbody || !currentData) return;

  tbody.innerHTML = (currentData.madina40Ziyarats || []).map((z, idx) => `
    <tr>
      <td data-label="Item #"><strong>#${z.num}</strong></td>
      <td data-label="Place Group">Place ${z.placeNum}</td>
      <td data-label="Landmark Name & Arabic"><strong>${z.name}</strong><br><small class="arabic-script" style="color: var(--c-gold-600);">${z.arabic || ''}</small></td>
      <td data-label="Category"><span style="font-size: 0.75rem; background:#f0fdf7; padding:3px 8px; border-radius:4px;">${z.category}</span></td>
      <td data-label="Action" class="admin-table-actions">
        <div class="admin-action-btns">
          <button class="btn btn-outline-emerald" style="padding: 4px 10px; font-size: 0.72rem;" onclick="editZiyarat(${idx})">Edit</button>
        </div>
      </td>
    </tr>
  `).join('');
}

window.editZiyarat = function(idx) {
  const z = currentData.madina40Ziyarats[idx];
  if (!z) return;

  const newName = prompt(`Edit Landmark Name (#${z.num}):`, z.name);
  if (newName !== null) z.name = newName;

  const newDesc = prompt(`Edit Description for ${z.name}:`, z.description);
  if (newDesc !== null) z.description = newDesc;

  saveAndRefresh('Ziyarat landmark updated.');
};


// =============================================================
// 5. GALLERY MANAGER
// =============================================================
function renderGalleryGrid() {
  const container = document.getElementById('adminGalleryGrid');
  if (!container || !currentData) return;

  container.innerHTML = (currentData.gallery || []).map((g, idx) => `
    <div style="border: 1px solid var(--c-charcoal-200); border-radius: 6px; padding: 10px; background:#fff;">
      <img src="${g.image}" alt="${g.title}" style="height: 140px; width: 100%; object-fit: cover; border-radius: 4px; margin-bottom: 8px;">
      <div style="font-weight: 700; font-size: 0.85rem;">${g.title}</div>
      <div style="font-size: 0.75rem; color: #666; margin-bottom: 8px;">Category: ${g.category}</div>
      <button class="btn" style="padding: 4px 10px; font-size: 0.72rem; color: #dc2626; border: 1px solid #dc2626;" onclick="deleteGalleryItem(${idx})">Remove</button>
    </div>
  `).join('');
}

window.addGalleryImage = function() {
  const imgUrl = prompt('Enter Image URL or Path (e.g. assets/images/makkah-hero.jpg):');
  if (!imgUrl) return;
  const title = prompt('Enter Image Title:', 'Sacred Pilgrimage View');
  const cat = prompt('Enter Category (Makkah, Madinah, Ziyarat, Hajj, Accommodation):', 'Madinah');

  if (!currentData.gallery) currentData.gallery = [];
  currentData.gallery.push({
    id: Date.now(),
    title: title || 'Sacred View',
    category: cat || 'Madinah',
    image: imgUrl
  });

  saveAndRefresh('Image added to gallery.');
};

window.deleteGalleryItem = function(idx) {
  if (confirm('Remove this photo from gallery?')) {
    currentData.gallery.splice(idx, 1);
    saveAndRefresh('Gallery photo removed.');
  }
};


// =============================================================
// 6. TESTIMONIALS
// =============================================================
function renderTestimonialsTable() {
  const tbody = document.getElementById('testimonialsTableBody');
  if (!tbody || !currentData) return;

  tbody.innerHTML = (currentData.testimonials || []).map((t, idx) => `
    <tr>
      <td data-label="Pilgrim / Family"><strong>${t.name}</strong></td>
      <td data-label="Group / City">${t.city}</td>
      <td data-label="Review Comment" style="font-size: 0.82rem; color: #555;">${t.comment}</td>
      <td data-label="Actions" class="admin-table-actions">
        <div class="admin-action-btns">
          <button class="btn btn-outline-emerald" style="padding: 4px 10px; font-size: 0.72rem;" onclick="editTestimonial(${idx})">Edit</button>
          <button class="btn" style="padding: 4px 10px; font-size: 0.72rem; color: #dc2626; border: 1px solid #dc2626;" onclick="deleteTestimonial(${idx})">Delete</button>
        </div>
      </td>
    </tr>
  `).join('');
}

window.addTestimonial = function() {
  const name = prompt('Pilgrim Name / Family:');
  if (!name) return;
  const city = prompt('Group / Journey Type (e.g. Umrah 2026 Group):', 'Umrah Pilgrim');
  const comment = prompt('Review / Comment:');

  if (!currentData.testimonials) currentData.testimonials = [];
  currentData.testimonials.push({
    id: Date.now(),
    name,
    city: city || '',
    comment: comment || '',
    rating: 5
  });

  saveAndRefresh('Testimonial added.');
};

window.editTestimonial = function(idx) {
  const t = currentData.testimonials[idx];
  if (!t) return;

  const newComment = prompt('Edit Pilgrim Comment:', t.comment);
  if (newComment !== null) t.comment = newComment;

  saveAndRefresh('Testimonial updated.');
};

window.deleteTestimonial = function(idx) {
  if (confirm('Delete this testimonial?')) {
    currentData.testimonials.splice(idx, 1);
    saveAndRefresh('Testimonial deleted.');
  }
};


// =============================================================
// 7. CONTACT & BUSINESS INFO FORM
// =============================================================
function renderContactForm() {
  if (!currentData || !currentData.siteInfo) return;
  const s = currentData.siteInfo;

  const brandNameInput = document.getElementById('confBrandName');
  if (brandNameInput) brandNameInput.value = s.brandName || '';

  const waInput = document.getElementById('confWhatsApp');
  if (waInput) waInput.value = s.whatsapp || '';

  const waRawInput = document.getElementById('confWhatsAppRaw');
  if (waRawInput) waRawInput.value = s.whatsappRaw || '';

  const saudiInput = document.getElementById('confSaudiContact');
  if (saudiInput) saudiInput.value = s.saudiContact || '';

  const saudiPersonInput = document.getElementById('confSaudiPerson');
  if (saudiPersonInput) saudiPersonInput.value = s.saudiContactPerson || '';

  const msgInput = document.getElementById('confDefaultMsg');
  if (msgInput) msgInput.value = s.defaultWhatsAppMessage || '';

  const saveBtn = document.getElementById('saveContactSettingsBtn');
  if (saveBtn) {
    saveBtn.onclick = () => {
      s.brandName = brandNameInput.value;
      s.whatsapp = waInput.value;
      s.whatsappRaw = waRawInput.value;
      s.saudiContact = saudiInput.value;
      s.saudiContactPerson = saudiPersonInput.value;
      s.defaultWhatsAppMessage = msgInput.value;

      saveAndRefresh('Contact and business settings saved successfully.');
    };
  }
}


// =============================================================
// 8. INQUIRIES INBOX
// =============================================================
function renderInquiriesTable() {
  const tbody = document.getElementById('inquiriesTableBody');
  if (!tbody || !currentData) return;

  const inqs = currentData.inquiries || [];
  if (inqs.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 24px; color:#888;">No inquiries received yet. Submissions from the website will appear here in real time.</td></tr>`;
    return;
  }

  tbody.innerHTML = inqs.map(inq => `
    <tr>
      <td data-label="Date">${new Date(inq.dateSubmitted || Date.now()).toLocaleDateString()}</td>
      <td data-label="Pilgrim Name"><strong>${inq.name}</strong></td>
      <td data-label="Phone / WhatsApp"><a href="tel:${inq.phone}" style="color:var(--c-emerald-800); font-weight:700;">${inq.phone}</a></td>
      <td data-label="Journey Type">${inq.journeyType} (${inq.pilgrims || 1} pilgrims)</td>
      <td data-label="Month">${inq.travelMonth || '-'}</td>
      <td data-label="Actions" class="admin-table-actions">
        <div class="admin-action-btns">
          <a href="https://wa.me/${inq.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Assalamu Alaikum ' + inq.name + ', this is Al-Taiba International regarding your pilgrimage inquiry.')}" 
             target="_blank" class="btn btn-whatsapp" style="padding: 4px 10px; font-size: 0.72rem;">
            Reply on WhatsApp
          </a>
        </div>
      </td>
    </tr>
  `).join('');
}


// =============================================================
// SAVE & BACKUP UTILITIES
// =============================================================
async function saveAndRefresh(alertMsg = 'Saved!') {
  await AppData.saveContent(currentData, 'altaiba786');
  initAdminUI();
  alert(alertMsg);
}

window.downloadBackupJSON = function() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(currentData, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `altaiba-content-backup-${new Date().toISOString().slice(0,10)}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
};

window.importBackupJSON = function(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = async (e) => {
    try {
      const parsed = JSON.parse(e.target.result);
      if (parsed.siteInfo && parsed.services) {
        currentData = parsed;
        await AppData.saveContent(currentData, 'altaiba786');
        initAdminUI();
        alert('Data imported and restored successfully!');
      } else {
        alert('Invalid Al-Taiba data format in selected JSON file.');
      }
    } catch (err) {
      alert('Error parsing JSON file: ' + err.message);
    }
  };
  reader.readAsText(file);
};
