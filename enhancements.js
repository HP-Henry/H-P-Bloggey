(() => {
  'use strict';

  // These appearance preferences are safe to store in this browser. Authentication,
  // moderation, and blog data must move to a trusted server before production use.
  const themes = [
    ['H/P Original', '#c5f267', '#21251f', '#f6f7f2'],
    ['Ocean', '#63c7d4', '#102f3a', '#eff9fa'],
    ['Sunset', '#ff9b74', '#3c2030', '#fff5ef'],
    ['Lavender', '#b9a2f4', '#302648', '#f7f4ff'],
    ['Rose', '#f28caf', '#472536', '#fff4f7'],
    ['Citrus', '#d2e84c', '#303516', '#fbfce9'],
    ['Forest', '#8cc99a', '#19372a', '#f1f8f2'],
    ['Midnight', '#7da8ff', '#101b32', '#edf2ff'],
    ['Coral Reef', '#ff806d', '#302528', '#fff3f0'],
    ['Arctic', '#9bd8f2', '#193344', '#f1faff'],
    ['Amethyst', '#d0a2e8', '#382445', '#fbf3ff'],
    ['Meadow', '#b6d96a', '#28351c', '#f7faef'],
    ['Monochrome', '#bcbcbc', '#202020', '#f5f5f5'],
    ['Coffee', '#d6a77a', '#38291f', '#faf4ed'],
    ['Mint', '#7ce0bb', '#17372f', '#effbf6'],
    ['Berry', '#e77ec2', '#3e1e3a', '#fff1fb'],
    ['Golden Hour', '#f3c45d', '#3b2b13', '#fff9e9'],
    ['Blueberry', '#8a9cf5', '#25284c', '#f2f3ff'],
    ['Terracotta', '#dc9276', '#40271f', '#fff5ef'],
    ['Sky', '#77b9f5', '#1d3046', '#f1f8ff']
  ];

  function init() {
    const root = document.documentElement;
    const picker = document.createElement('label');
    picker.className = 'theme-control';
    picker.innerHTML = '<span>Colour scheme</span><select aria-label="Choose a colour scheme"></select>';
    const select = picker.querySelector('select');
    themes.forEach(([name]) => {
      const option = document.createElement('option');
      option.value = name;
      option.textContent = name;
      select.append(option);
    });
    const saved = localStorage.getItem('hp-bloggey-theme') || 'H/P Original';
    const applyTheme = (name) => {
      const theme = themes.find(([label]) => label === name) || themes[0];
      root.style.setProperty('--green', theme[1]);
      root.style.setProperty('--ink', theme[2]);
      root.style.setProperty('--cream', theme[3]);
      select.value = theme[0];
      localStorage.setItem('hp-bloggey-theme', theme[0]);
    };
    select.addEventListener('change', () => applyTheme(select.value));
    applyTheme(saved);
    document.querySelector('.site-header')?.append(picker);

    const footer = document.querySelector('footer');
    if (footer) {
      const links = document.createElement('nav');
      links.className = 'legal-links';
      links.setAttribute('aria-label', 'Legal information');
      links.innerHTML = '<a href="terms.html">Terms &amp; Conditions</a><a href="privacy.html">Privacy Policy</a>';
      footer.append(links);
    }

    // This is only a low-friction honeypot, not CAPTCHA or robust bot protection.
    const signup = document.getElementById('signupForm');
    if (signup) {
      const trap = document.createElement('div');
      trap.className = 'bot-trap';
      trap.setAttribute('aria-hidden', 'true');
      trap.innerHTML = '<label>Leave this field empty<input name="website_url" tabindex="-1" autocomplete="off"></label>';
      signup.append(trap);
      signup.addEventListener('submit', (event) => {
        if (trap.querySelector('input').value) {
          event.preventDefault();
          event.stopImmediatePropagation();
          const message = document.getElementById('authMessage');
          if (message) message.textContent = 'We could not verify this sign-up. Please try again.';
        }
      }, true);
    }

    // The existing seeded stories are generated sample content, not verified posts
    // by the named community accounts. Make that distinction visible to visitors.
    const publicSection = document.getElementById('tab-public');
    if (publicSection) {
      const notice = document.createElement('p');
      notice.className = 'sample-content-notice';
      notice.textContent = 'Some stories and account names shown here are automated sample content created by site bots for illustration. They are not verified posts from real community members.';
      publicSection.insertBefore(notice, publicSection.querySelector('.blog-grid'));
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
