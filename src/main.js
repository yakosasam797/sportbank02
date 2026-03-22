import { icons } from './js/icons.js';
import { organisations, sponsorsData, peopleData, companiesData, companyPartnersData, contactRevealData } from './js/data.js';

// ─── Router ────────────────────────────────────────────────────────
let currentRoute = '';

function navigate(hash) {
  window.location.hash = hash;
}

function getRoute() {
  return window.location.hash.slice(1) || '/organisations';
}

function handleRoute() {
  const route = getRoute();
  if (route === currentRoute) return;
  currentRoute = route;
  renderSidebar();
  renderPage(route);
}

window.addEventListener('hashchange', handleRoute);
window.addEventListener('DOMContentLoaded', () => {
  if (!window.location.hash) window.location.hash = '#/organisations';
  handleRoute();
});

// ─── Sidebar ───────────────────────────────────────────────────────
function renderSidebar() {
  const route = getRoute();
  const sidebar = document.getElementById('sidebar');

  const isOrgActive = route.startsWith('/organisations') || route.startsWith('/saved') || route.startsWith('/companies');
  const isPeopleActive = route.startsWith('/people');

  sidebar.innerHTML = `
    <div class="sidebar-logo">
      <div class="sidebar-logo-icon">S</div>
      <span class="sidebar-logo-text">SportBnK</span>
    </div>

    <div class="sidebar-section">
      <div class="sidebar-section-title">MAIN</div>
      <nav class="sidebar-nav">
        <button class="sidebar-nav-item ${route === '/dashboard' ? 'active' : ''}" onclick="window.location.hash='#/organisations'">
          <span class="nav-icon">${icons.dashboard}</span>
          Dashboard
        </button>

        <button class="sidebar-nav-item ${isOrgActive ? 'active expanded' : ''}" onclick="toggleSubNav(this, 'org-sub')">
          <span class="nav-icon">${icons.organisations}</span>
          Organisations
          <span class="nav-chevron">${icons.chevronDown}</span>
        </button>
        <div class="sidebar-sub-nav ${isOrgActive ? 'open' : ''}" id="org-sub">
          <button class="sidebar-sub-item ${route === '/saved' ? 'active' : ''}" onclick="window.location.hash='#/saved'">Saved</button>
        </div>

        <button class="sidebar-nav-item ${isPeopleActive ? 'active expanded' : ''}" onclick="toggleSubNav(this, 'people-sub')">
          <span class="nav-icon">${icons.people}</span>
          People
          <span class="nav-chevron">${icons.chevronDown}</span>
        </button>
        <div class="sidebar-sub-nav ${isPeopleActive ? 'open' : ''}" id="people-sub">
          <button class="sidebar-sub-item ${route === '/people/saved' ? 'active' : ''}" onclick="window.location.hash='#/people'">Saved</button>
          <button class="sidebar-sub-item ${route.startsWith('/companies') ? 'active' : ''}" onclick="window.location.hash='#/companies'">Companies</button>
        </div>
      </nav>
    </div>

    <div class="sidebar-section">
      <div class="sidebar-section-title">CRM</div>
      <nav class="sidebar-nav">
        <button class="sidebar-nav-item" onclick="window.location.hash='#/organisations'">
          <span class="nav-icon">${icons.partners}</span>
          My Partners
        </button>
      </nav>
    </div>

    <div class="sidebar-bottom">
      <nav class="sidebar-nav">
        <button class="sidebar-nav-item">
          <span class="nav-icon">${icons.settings}</span>
          Settings
        </button>
        <button class="sidebar-nav-item">
          <span class="nav-icon">${icons.help}</span>
          Help
        </button>
      </nav>

      <div class="sidebar-credits">
        <div class="sidebar-credits-icon">${icons.lightning}</div>
        <span class="sidebar-credits-text">260 Credits left</span>
      </div>

      <div class="sidebar-user">
        <div class="sidebar-user-avatar">YS</div>
        <div class="sidebar-user-info">
          <span class="sidebar-user-name">Yakshith S</span>
          <span class="sidebar-user-role">Brand Account</span>
        </div>
      </div>
    </div>
  `;
}

window.toggleSubNav = function(btn, subId) {
  const sub = document.getElementById(subId);
  const isOpen = sub.classList.contains('open');
  // Close all
  document.querySelectorAll('.sidebar-sub-nav').forEach(s => s.classList.remove('open'));
  document.querySelectorAll('.sidebar-nav-item').forEach(b => b.classList.remove('expanded'));
  if (!isOpen) {
    sub.classList.add('open');
    btn.classList.add('expanded');
  }
};

// ─── Page Router ───────────────────────────────────────────────────
function renderPage(route) {
  const main = document.getElementById('main-content');

  if (route === '/organisations') return renderOrganisationsPage(main);
  if (route === '/saved') return renderSavedOrganisationsPage(main);
  if (route.match(/^\/organisations\/[\w-]+\/people$/)) return renderOrgDetailPeoplePage(main, route);
  if (route.match(/^\/organisations\/[\w-]+$/)) return renderOrgDetailSponsorsPage(main, route);
  if (route === '/people') return renderPeoplePage(main);
  if (route.match(/^\/companies\/[\w-]+$/)) return renderCompanyDetailPage(main, route);
  if (route === '/companies') return renderCompaniesPage(main);

  // Default
  renderOrganisationsPage(main);
}

// ─── Shared Components ─────────────────────────────────────────────
function pageHeader(title, subtitle) {
  return `
    <div class="page-header">
      <div class="page-header-left">
        <h1 class="page-header-title">${title}</h1>
        <p class="page-header-subtitle">${subtitle}</p>
      </div>
      <div class="page-header-right">
        <div class="notification-bell">
          ${icons.bell}
          <span class="notification-badge">3</span>
        </div>
      </div>
    </div>
  `;
}

function filterBar() {
  return `
    <div class="filter-bar">
      <div class="filter-search-row">
        <button class="filter-button">
          ${icons.filter}
          <span>Filter</span>
        </button>
        <div class="search-input-wrapper">
          ${icons.search}
          <input type="text" placeholder="Search organisations, deals...">
        </div>
      </div>
      <div class="filter-pills-row">
        <button class="filter-pill active">All Sports</button>
        <button class="filter-pill">Football</button>
        <button class="filter-pill">Cricket</button>
        <button class="filter-pill">Baseball</button>
        <button class="filter-pill">Basketball</button>
        <span class="filter-divider"></span>
        <button class="filter-pill active">All Status</button>
        <button class="filter-pill">In-Market</button>
        <button class="filter-pill">Expiring Soon</button>
        <button class="filter-pill">Likely to Buy</button>
        <button class="filter-pill">Active Deal</button>
        <span class="filter-count">Showing 8 of 2,333</span>
      </div>
    </div>
  `;
}

function statusBadge(status) {
  const labels = {
    'active-deal': 'Active Deal',
    'in-market': 'In-Market',
    'expiring-soon': 'Expiring Soon',
    'likely-to-buy': 'Likely to Buy',
  };
  return `<span class="status-badge ${status}">${labels[status] || status}</span>`;
}

function orgAvatar(org) {
  if (org.logo) {
    return `<div class="org-avatar"><img src="${org.logo}" alt="${org.name}" onerror="this.parentElement.innerHTML='<div class=\\'org-avatar-text\\' style=\\'background:${org.color || '#00C48C'}\\'>${(org.initials || org.name.substring(0,2))}</div>'"></div>`;
  }
  return `<div class="org-avatar-text" style="background:${org.color || '#00C48C'}">${org.initials || org.name.substring(0,2)}</div>`;
}

function breadcrumb(items) {
  return `
    <nav class="breadcrumb">
      ${items.map((item, i) => {
        if (i === items.length - 1) {
          return `<span class="breadcrumb-current">${item.label}</span>`;
        }
        return `<span class="breadcrumb-link" onclick="window.location.hash='#${item.href}'">${item.label}</span>
                <span class="breadcrumb-separator">${icons.chevronRight}</span>`;
      }).join('')}
    </nav>
  `;
}

// ─── Screen 1: Organisations List ──────────────────────────────────
function renderOrganisationsPage(main) {
  main.innerHTML = `
    <div class="page-container">
      ${pageHeader('Organisations', '8 organisations tracked globally')}
      ${filterBar()}
      <div class="data-table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th class="col-checkbox"><div class="table-checkbox"></div></th>
              <th>Organisation</th>
              <th>Sport / League</th>
              <th>Sponsors</th>
              <th>Status</th>
              <th class="col-action"></th>
            </tr>
          </thead>
          <tbody>
            ${organisations.map(org => `
              <tr>
                <td class="col-checkbox"><div class="table-checkbox"></div></td>
                <td>
                  <div class="org-cell">
                    ${orgAvatar(org)}
                    <div class="org-info">
                      <span class="org-name">${org.name}</span>
                      <span class="org-location">${icons.mapPin} ${org.location}</span>
                    </div>
                  </div>
                </td>
                <td>
                  <div class="sport-cell">
                    <span class="sport-name">${org.sport}</span>
                    <span class="sport-league">${org.league}</span>
                  </div>
                </td>
                <td>
                  <div class="sponsors-cell">
                    ${org.sponsors.map(s => `<div class="sponsor-icon"><img src="${s.logo}" alt="${s.name}" onerror="this.style.display='none'"></div>`).join('')}
                    ${org.sponsorExtra > 0 ? `<span class="sponsor-more">+${org.sponsorExtra}</span>` : ''}
                  </div>
                </td>
                <td>${statusBadge(org.status)}</td>
                <td class="col-action">
                  <button class="btn-view" onclick="window.location.hash='#/organisations/${org.id}'">View</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
  setupFilterPills();
}

// ─── Screen 2: Saved Organisations ────────────────────────────────
function renderSavedOrganisationsPage(main) {
  main.innerHTML = `
    <div class="page-container">
      ${pageHeader('Saved Organisations', '8 organisations saved')}
      ${filterBar()}
      <div class="data-table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th>Organisation</th>
              <th>Sport / League</th>
              <th>Sponsors</th>
              <th>Status</th>
              <th class="col-action"></th>
            </tr>
          </thead>
          <tbody>
            ${organisations.map(org => `
              <tr>
                <td>
                  <div class="org-cell">
                    ${orgAvatar(org)}
                    <div class="org-info">
                      <span class="org-name">${org.name}</span>
                      <span class="org-location">${icons.mapPin} ${org.location}</span>
                    </div>
                  </div>
                </td>
                <td>
                  <div class="sport-cell">
                    <span class="sport-name">${org.sport}</span>
                    <span class="sport-league">${org.league}</span>
                  </div>
                </td>
                <td>
                  <div class="sponsors-cell">
                    ${org.sponsors.map(s => `<div class="sponsor-icon"><img src="${s.logo}" alt="${s.name}" onerror="this.style.display='none'"></div>`).join('')}
                    ${org.sponsorExtra > 0 ? `<span class="sponsor-more">+${org.sponsorExtra}</span>` : ''}
                  </div>
                </td>
                <td>${statusBadge(org.status)}</td>
                <td class="col-action">
                  <div class="action-cell">
                    <button class="btn-view" onclick="window.location.hash='#/organisations/${org.id}'">View</button>
                    <div class="table-bookmark">${icons.bookmarkFilled}</div>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
  setupFilterPills();
}

// ─── Org Detail Card (shared between Sponsors and People tabs) ─────
function orgDetailCard(org) {
  return `
    <div class="detail-card">
      <div class="detail-card-gradient"></div>
      <div class="detail-card-content">
        <div class="detail-card-header">
          <div class="detail-card-left">
            <div class="detail-org-logo">
              ${org.logo ? `<img src="${org.logo}" alt="${org.name}" onerror="this.parentElement.innerHTML='${org.initials || org.name.substring(0,2)}'">` : `<span style="font-weight:700;color:var(--color-text-dark)">${org.initials || org.name.substring(0,2)}</span>`}
            </div>
            <div class="detail-org-info">
              <div class="detail-org-name-row">
                <h2 class="detail-org-name">${org.name}</h2>
              </div>
              <div class="detail-org-tags">
                ${org.tags.map(t => `<span class="tag-badge">${t}</span>`).join('')}
              </div>
              <div class="detail-org-location">${icons.mapPin} ${org.location}</div>
            </div>
          </div>
          <div class="detail-card-right">
            <a class="detail-website" href="#">${icons.globe} ${org.website}</a>
            <div class="detail-social">
              <span class="detail-social-label">Social</span>
              <div class="social-icon">${icons.instagram}</div>
              <div class="social-icon">${icons.twitter}</div>
              <div class="social-icon">${icons.youtube}</div>
              <div class="social-icon">${icons.tiktok}</div>
            </div>
            <div class="detail-bookmark">${icons.bookmark}</div>
          </div>
        </div>
        <div class="detail-description">
          <p>${org.description}</p>
        </div>
      </div>
    </div>
  `;
}

// ─── Screen 3: Org Detail - Sponsors Tab ──────────────────────────
function renderOrgDetailSponsorsPage(main, route) {
  const orgId = route.split('/')[2];
  const org = organisations.find(o => o.id === orgId) || organisations[0];

  main.innerHTML = `
    <div class="page-container">
      ${breadcrumb([
        { label: 'Organisations', href: '/organisations' },
        { label: org.name, href: `/organisations/${org.id}` },
      ])}
      ${orgDetailCard(org)}
      <div class="detail-table-section">
        <div class="tabs-container">
          <button class="tab-button active" onclick="window.location.hash='#/organisations/${org.id}'">Sponsors</button>
          <button class="tab-button" onclick="window.location.hash='#/organisations/${org.id}/people'">People</button>
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th>Brand Name</th>
              <th>Type</th>
              <th>Status</th>
              <th class="col-action"></th>
            </tr>
          </thead>
          <tbody>
            ${[...sponsorsData, ...sponsorsData.slice(0,4)].map(s => `
              <tr>
                <td>
                  <div class="org-cell">
                    <div class="org-avatar"><img src="${s.logo}" alt="${s.name}" onerror="this.style.display='none'"></div>
                    <div class="org-info">
                      <span class="org-name">${s.name}</span>
                      <span class="org-location" style="gap:0">${s.role}</span>
                    </div>
                  </div>
                </td>
                <td>${s.type}</td>
                <td>${statusBadge(s.status)}</td>
                <td class="col-action">
                  <button class="btn-view" onclick="window.location.hash='#/companies/${s.name.toLowerCase()}'">View</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ─── Screen 4: Org Detail - People Tab ────────────────────────────
function renderOrgDetailPeoplePage(main, route) {
  const orgId = route.split('/')[2];
  const org = organisations.find(o => o.id === orgId) || organisations[0];

  main.innerHTML = `
    <div class="page-container">
      ${breadcrumb([
        { label: 'Organisations', href: '/organisations' },
        { label: org.name, href: `/organisations/${org.id}` },
      ])}
      ${orgDetailCard(org)}
      <div class="detail-table-section">
        <div class="tabs-container">
          <button class="tab-button" onclick="window.location.hash='#/organisations/${org.id}'">Sponsors</button>
          <button class="tab-button active" onclick="window.location.hash='#/organisations/${org.id}/people'">People</button>
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Title</th>
              <th>Department</th>
              <th>Seniority</th>
              <th class="col-action">Contact</th>
            </tr>
          </thead>
          <tbody>
            ${peopleData.map((p, i) => `
              <tr>
                <td>
                  <div class="person-cell">
                    <div class="person-avatar" style="background:${p.color}">${p.initials}</div>
                    <span class="person-name">${p.name}</span>
                  </div>
                </td>
                <td>${p.title}</td>
                <td>${p.department}</td>
                <td>${p.seniority}</td>
                <td class="col-action">
                  <div class="action-cell">
                    <span class="credit-count">${icons.lightning} ${p.credits}</span>
                    <button class="btn-reveal" onclick="openContactModal()">
                      ${icons.lock} Reveal
                    </button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ─── Screen 5: People Page ────────────────────────────────────────
function renderPeoplePage(main) {
  main.innerHTML = `
    <div class="page-container">
      ${pageHeader('People', '15 people tracked globally')}
      ${filterBar()}
      <div class="data-table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th class="col-checkbox"><div class="table-checkbox"></div></th>
              <th>Name</th>
              <th>Title</th>
              <th>Department</th>
              <th>Seniority</th>
              <th class="col-action">Contact</th>
            </tr>
          </thead>
          <tbody>
            ${peopleData.map(p => `
              <tr>
                <td class="col-checkbox"><div class="table-checkbox"></div></td>
                <td>
                  <div class="person-cell">
                    <div class="person-avatar" style="background:${p.color}">${p.initials}</div>
                    <span class="person-name">${p.name}</span>
                  </div>
                </td>
                <td>${p.title}</td>
                <td>${p.department}</td>
                <td>${p.seniority}</td>
                <td class="col-action">
                  <div class="action-cell">
                    <span class="credit-count">${icons.lightning} ${p.credits}</span>
                    <button class="btn-reveal" onclick="openContactModal()">
                      ${icons.lock} Reveal
                    </button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
  setupFilterPills();
}

// ─── Screen 6: Companies Page ─────────────────────────────────────
function renderCompaniesPage(main) {
  main.innerHTML = `
    <div class="page-container">
      ${pageHeader('Organisations', '8 organisations tracked globally')}
      ${filterBar()}
      <div class="data-table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th class="col-checkbox"><div class="table-checkbox"></div></th>
              <th>Brand Name</th>
              <th>Industry</th>
              <th>City</th>
              <th>Country</th>
            </tr>
          </thead>
          <tbody>
            ${companiesData.map(c => `
              <tr style="cursor:pointer" onclick="window.location.hash='#/companies/${c.id}'">
                <td class="col-checkbox"><div class="table-checkbox"></div></td>
                <td>
                  <div class="org-cell">
                    <div class="org-avatar"><img src="${c.logo}" alt="${c.name}" onerror="this.style.display='none'"></div>
                    <div class="org-info">
                      <span class="org-name">${c.name}</span>
                      <span class="org-location" style="gap:0">${c.role}</span>
                    </div>
                  </div>
                </td>
                <td><span class="industry-badge">${c.industry}</span></td>
                <td>${c.city}</td>
                <td>${c.country}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
  setupFilterPills();
}

// ─── Screen 7: Company Detail - Partners Tab ──────────────────────
function renderCompanyDetailPage(main, route) {
  const companyId = route.split('/')[2];
  const company = companiesData.find(c => c.id === companyId) || companiesData[0];

  main.innerHTML = `
    <div class="page-container">
      ${breadcrumb([
        { label: 'Organisations', href: '/organisations' },
        { label: 'Sponsors', href: '/companies' },
        { label: company.name, href: `/companies/${company.id}` },
      ])}
      <div class="detail-card">
        <div class="detail-card-gradient"></div>
        <div class="detail-card-content">
          <div class="detail-card-header">
            <div class="detail-card-left">
              <div class="detail-org-logo-square">
                <img src="${company.logo}" alt="${company.name}" onerror="this.style.display='none'">
              </div>
              <div class="detail-org-info">
                <div class="detail-org-name-row">
                  <h2 class="detail-org-name">${company.name}</h2>
                  ${company.category ? `<span class="category-badge">${company.category}</span>` : ''}
                </div>
                <div class="detail-org-tags">
                  ${(company.tags || []).map(t => `<span class="tag-badge">${t}</span>`).join('')}
                </div>
                <div class="detail-org-location">${icons.mapPin} ${company.location || company.city + ', ' + company.country}</div>
              </div>
            </div>
            <div class="detail-card-right">
              <a class="detail-website" href="#">${icons.globe} ${company.website || 'website.com'}</a>
              <div class="detail-social">
                <span class="detail-social-label">Social</span>
                <div class="social-icon">${icons.instagram}</div>
                <div class="social-icon">${icons.twitter}</div>
                <div class="social-icon">${icons.youtube}</div>
                <div class="social-icon">${icons.tiktok}</div>
              </div>
              <div class="detail-bookmark">${icons.bookmark}</div>
            </div>
          </div>
          <div class="detail-description">
            <p>${company.description || 'Leading brand in the sports industry.'}</p>
          </div>
        </div>
      </div>
      <div class="detail-table-section">
        <div class="tabs-container">
          <button class="tab-button active">Partners</button>
          <button class="tab-button">People</button>
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th>Organization</th>
              <th>Type</th>
              <th>Status</th>
              <th class="col-action"></th>
            </tr>
          </thead>
          <tbody>
            ${companyPartnersData.map(p => `
              <tr>
                <td>
                  <div class="org-cell">
                    <div class="org-avatar"><img src="${p.logo}" alt="${p.name}" onerror="this.style.display='none'"></div>
                    <div class="org-info">
                      <span class="org-name">${p.name}</span>
                      <span class="org-location" style="gap:0">${p.sport}</span>
                    </div>
                  </div>
                </td>
                <td>${p.type}</td>
                <td>${statusBadge(p.status)}</td>
                <td class="col-action">
                  <button class="btn-view" onclick="window.location.hash='#/organisations/${p.id}'">View</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ─── Contact Modal ─────────────────────────────────────────────────
window.openContactModal = function() {
  const overlay = document.getElementById('modal-overlay');
  const c = contactRevealData;
  overlay.innerHTML = `
    <div class="contact-modal">
      <div class="modal-header">
        <div class="modal-avatar" style="background:${c.color}">${c.initials}</div>
        <div class="modal-person-info">
          <div class="modal-person-name">${c.name}</div>
          <div class="modal-person-title">${c.title}</div>
          <div class="modal-person-tenure">${c.tenure}</div>
        </div>
        <div class="modal-close" onclick="closeContactModal()">${icons.x}</div>
      </div>
      <div class="modal-body">
        <p class="modal-bio">${c.bio}</p>
        <div class="contact-item">
          <div class="contact-item-icon">${icons.mail}</div>
          <span class="contact-item-value">${c.email}</span>
        </div>
        <div class="contact-item">
          <div class="contact-item-icon">${icons.phone}</div>
          <span class="contact-item-value">${c.phone}</span>
        </div>
        <div class="contact-item">
          <div class="contact-item-icon"><span style="width:16px;height:16px;display:inline-block;color:#0A66C2">${icons.linkedin}</span></div>
          <span class="contact-item-value">${c.linkedin}</span>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn-unlock">Unlock</button>
        <div class="modal-footer-row">
          <span class="modal-credit-cost">${icons.lightning} ${c.credits} credit</span>
          <div class="modal-bookmark">${icons.bookmark}</div>
        </div>
      </div>
    </div>
  `;
  overlay.classList.add('open');
  overlay.addEventListener('click', function handler(e) {
    if (e.target === overlay) {
      closeContactModal();
      overlay.removeEventListener('click', handler);
    }
  });
};

window.closeContactModal = function() {
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.remove('open');
};

// ─── Filter Pills Interactivity ────────────────────────────────────
function setupFilterPills() {
  document.querySelectorAll('.filter-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      // For sport pills: first 5 pills
      const allPills = Array.from(pill.parentElement.querySelectorAll('.filter-pill'));
      const divider = pill.parentElement.querySelector('.filter-divider');
      const dividerIndex = allPills.indexOf(divider?.previousElementSibling);

      // Simple toggle for now
      pill.classList.toggle('active');
    });
  });

  document.querySelectorAll('.table-checkbox').forEach(cb => {
    cb.addEventListener('click', () => {
      cb.classList.toggle('checked');
    });
  });
}

// ─── Mobile Sidebar Toggle ─────────────────────────────────────────
window.toggleSidebar = function() {
  document.getElementById('sidebar').classList.toggle('open');
  document.querySelector('.sidebar-overlay')?.classList.toggle('open');
};
