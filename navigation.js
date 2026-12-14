
(function () {
  const navbarHTML = `
    <!-- HEADER -->
    <header class="cnav-header-bar">

      <div class="cnav-logo-box">
        <a href="index.html" class="cnav-action">
          <img src="https://raw.githubusercontent.com/filmyfly4wap/icon/main/crickettv.png"
               alt="Cricket TV">
        </a>
      </div>

      <div class="cnav-header-right">
        <label for="mobile-nav-checkbox" class="cnav-hamburger-btn">
          <svg viewBox="0 0 24 24">
            <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
          </svg>
        </label>
      </div>
    </header>

    <input type="checkbox" id="mobile-nav-checkbox">

    <aside class="cnav-drawer-menu">

      <div class="cnav-drawer-head">

        <div class="cnav-menu-title-wrap">
          <span class="cnav-menu-title">MENU</span>

          <!-- OFFLINE INDICATOR — replaces MENU when offline -->
          <span class="cnav-offline-status" id="cnavOfflineStatus">
            <span class="cnav-offline-dot"></span>
            OFFLINE
          </span>
        </div>

        <label for="mobile-nav-checkbox" class="cnav-drawer-close-btn">
          <svg viewBox="0 0 24 24">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
          </svg>
        </label>
      </div>

      <ul class="cnav-link-list">

        <li>
          <a href="index.html" class="cnav-item-link cnav-action">
            <svg viewBox="0 0 24 24">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
            </svg>
            Home
          </a>
        </li>

        <li>
          <a href="music.html" class="cnav-item-link cnav-action">
            <svg viewBox="0 0 24 24">
              <path d="M21 3v12.5a3.5 3.5 0 1 1-2-3.16V7.64L9 9.31V18.5a3.5 3.5 0 1 1-2-3.16V6.62L21 3z"/>
            </svg>
            Music Play
          </a>
        </li>

        <li>
          <a href="about-us.html" class="cnav-item-link cnav-action">
            <svg viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
            </svg>
            About Us
          </a>
        </li>

        <li>
          <a href="contact-us.html" class="cnav-item-link cnav-action">
            <svg viewBox="0 0 24 24">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
            </svg>
            Contact Us
          </a>
        </li>

        <li>
          <a href="privacy-policy.html" class="cnav-item-link cnav-action">
            <svg viewBox="0 0 24 24">
              <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>
            </svg>
            Privacy Policy
          </a>
        </li>

        <li>
          <a href="teams-condition.html" class="cnav-item-link cnav-action">
            <svg class="terms-icon" viewBox="0 0 24 24"
                 xmlns="http://www.w3.org/2000/svg">
              <path
                d="M6 2h9l5 5v15H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm8 1v5h5M7 12h10M7 16h10M7 19h7"
                fill="none"
                stroke="#2962FF"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"/>
            </svg>
            Terms & Conditions
          </a>
        </li>

        <li>
          <a href="mailto:helpfilmyfly4wap@gmail.com"
             class="cnav-item-link cnav-action">
            <svg viewBox="0 0 24 24">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
            </svg>
            Gmail
          </a>
        </li>

      </ul>

      <div class="cnav-bottom-section">

        <div class="cnav-bottom-divider"></div>

        <div class="cnav-download-title">
          DOWNLOAD & CONNECT
        </div>

        <a href="https://t.me/YOUR_TELEGRAM"
           target="_blank"
           rel="noopener noreferrer"
           class="cnav-telegram-btn cnav-action">

          <svg viewBox="0 0 24 24">
            <path d="M22 2L2 9.5l7.2 2.7L12 21l4-5.2 5.2-13.8zM9.2 12.2l8.4-6.1-6.6 7.2-.5 4.1-1.3-5.2z"/>
          </svg>

          <span>Join Telegram</span>
          <span class="cnav-btn-arrow">↗</span>
        </a>

        <div class="cnav-app-buttons">

          <a href="YOUR_PLAY_STORE_URL"
             target="_blank"
             rel="noopener noreferrer"
             class="cnav-app-btn cnav-action">

            <svg viewBox="0 0 24 24">
              <path fill="#34A853" d="M3 2.5v19l10-9.5z"/>
              <path fill="#4285F4" d="M13 12l3.5-3.5 4.2 2.4c1 .6 1 1.6 0 2.2l-4.2 2.4z"/>
              <path fill="#FBBC04" d="M3 2.5l13.5 6L13 12z"/>
              <path fill="#EA4335" d="M3 21.5l13.5-6L13 12z"/>
            </svg>

            <span>
              <small>GET IT ON</small>
              <strong>Play Store</strong>
            </span>
          </a>

          <a href="YOUR_APP_STORE_URL"
             target="_blank"
             rel="noopener noreferrer"
             class="cnav-app-btn cnav-action">

            <svg viewBox="0 0 24 24">
              <path fill="currentColor"
                d="M17.05 12.54c.02 2.17 1.9 2.89 1.92 2.9-.02.05-.3 1.03-.99 2.04-.6.87-1.22 1.74-2.2 1.76-.96.02-1.27-.57-2.37-.57-1.1 0-1.44.55-2.35.59-.94.03-1.65-.95-2.26-1.82-1.25-1.8-2.2-5.1-.92-7.33.64-1.11 1.78-1.82 3.01-1.84.94-.02 1.83.63 2.4.63.57 0 1.64-.78 2.77-.67.47.02 1.8.19 2.65 1.44-.07.05-1.59.93-1.66 2.87zM15.3 5.9c.5-.6.84-1.44.75-2.28-.73.03-1.6.49-2.12 1.09-.46.53-.87 1.39-.76 2.2.81.06 1.63-.41 2.13-1.01z"/>
            </svg>

            <span>
              <small>DOWNLOAD ON</small>
              <strong>App Store</strong>
            </span>
          </a>

        </div>
      </div>

    </aside>

    <label for="mobile-nav-checkbox"
           class="cnav-backdrop-overlay"></label>
  `;

  function injectNavbar() {
    if (document.querySelector('.cnav-header-bar')) return;

    document.body.insertAdjacentHTML('afterbegin', navbarHTML);

    const drawer = document.querySelector('.cnav-drawer-menu');
    const status = document.getElementById('cnavOfflineStatus');

    if (navigator.onLine) {
      drawer.classList.add('cnav-loading');
      setTimeout(function () {
        drawer.classList.remove('cnav-loading');
      }, 750);
    }

    function updateConnection() {
      const online = navigator.onLine;
      document.body.classList.toggle('cnav-is-offline', !online);
      if (status) status.classList.toggle('show', !online);
    }

    updateConnection();
    window.addEventListener('online', updateConnection);
    window.addEventListener('offline', updateConnection);

    document.addEventListener('click', function (event) {
      const link = event.target.closest('.cnav-action');
      if (!link) return;
      if (!navigator.onLine) {
        event.preventDefault();
        event.stopPropagation();
      }
    }, true);

    document.querySelectorAll('.cnav-action').forEach(function (link) {
      link.addEventListener('click', function () {
        if (!navigator.onLine) return;
        const checkbox = document.getElementById('mobile-nav-checkbox');
        if (checkbox) checkbox.checked = false;
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectNavbar);
  } else {
    injectNavbar();
  }

})();
