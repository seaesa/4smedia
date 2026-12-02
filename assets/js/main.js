(function () {
  'use strict';

  var header = document.querySelector('.v2-header');
  var searchToggle = document.querySelector('.v2-search-toggle');
  var menuToggle = document.querySelector('.v2-menu');
  var links = document.querySelector('.v2-links');
  var loginButton = document.querySelector('.v2-login');
  var data = window.QDM_DATA || { tournaments: [], teams: [] };

  // Lowercase, trim, strip Vietnamese diacritics (đ → d).
  function normalize(value) {
    return String(value)
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/đ/gi, 'd')
      .toLowerCase()
      .trim();
  }

  // Search haystack per tournament: its own name + every team name in it.
  var index = data.tournaments.map(function (t) {
    var teamNames = data.teams
      .filter(function (team) { return team.tournamentId === t.id; })
      .map(function (team) { return normalize(team.name); });
    return { tournament: t, keys: [normalize(t.name)].concat(teamNames) };
  });

  function search(query) {
    var q = normalize(query);
    if (!q) return null;
    return index
      .filter(function (entry) {
        return entry.keys.some(function (key) { return key.indexOf(q) !== -1; });
      })
      .map(function (entry) { return entry.tournament; });
  }

  function renderResults(panel, query) {
    var old = panel.querySelector(':scope > div');
    if (old) old.remove();
    var results = search(query);
    if (!results) return;

    var list = document.createElement('div');
    if (results.length) {
      results.forEach(function (t) {
        var a = document.createElement('a');
        a.href = '/giai-dau/' + t.id;
        a.textContent = t.name + ' →';
        list.appendChild(a);
      });
    } else {
      var empty = document.createElement('p');
      empty.textContent = 'Không tìm thấy giải đấu phù hợp.';
      list.appendChild(empty);
    }
    panel.appendChild(list);
  }

  function openSearch() {
    var panel = document.createElement('div');
    panel.className = 'v2-search v2-shell';

    var label = document.createElement('label');
    label.htmlFor = 'v2-query';
    label.textContent = 'Tìm giải đấu, đội bóng';

    var input = document.createElement('input');
    input.id = 'v2-query';
    input.type = 'search';
    input.placeholder = 'Nhập tên giải hoặc đội bóng…';
    input.addEventListener('input', function () { renderResults(panel, input.value); });

    panel.appendChild(label);
    panel.appendChild(input);
    header.appendChild(panel);
    input.focus();
  }

  searchToggle.addEventListener('click', function () {
    var panel = header.querySelector('.v2-search');
    if (panel) {
      panel.remove();
      searchToggle.setAttribute('aria-expanded', 'false');
    } else {
      openSearch();
      searchToggle.setAttribute('aria-expanded', 'true');
    }
  });

  // Mobile menu: only the toggle opens/closes it (matches original).
  menuToggle.addEventListener('click', function () {
    var open = links.classList.toggle('expanded');
    menuToggle.setAttribute('aria-expanded', String(open));
  });

  loginButton.addEventListener('click', function () {
    window.location.href = '/dang-nhap';
  });

  // Section routes (/giai-dau, /lich-thi-dau, …) jump to their section on load.
  var route = document.body.getAttribute('data-route');
  if (route && route !== 'home' && route !== 'login') {
    requestAnimationFrame(function () {
      var target = document.getElementById(route);
      if (target) target.scrollIntoView({ behavior: 'instant' });
    });
  }

  // Auth pages (/dang-nhap, /dang-ky, /quen-mat-khau). The static build has no auth
  // backend, so requests end with a connection notice after the in-flight state.
  var authForm = document.querySelector('form[data-auth]');
  if (authForm) {
    var dialog = authForm.closest('.auth-dialog');
    var submit = authForm.querySelector('button[type="submit"]');
    var google = dialog.querySelector('.google-auth');
    var NETWORK = 'Chưa thể kết nối hệ thống đăng nhập. Vui lòng kiểm tra mạng và thử lại.';

    var message = function (text, kind) {
      var old = dialog.querySelector('.auth-message');
      if (old) old.remove();
      if (!text) return;
      var box = document.createElement('div');
      box.className = 'auth-message ' + kind;
      box.setAttribute('role', kind === 'error' ? 'alert' : 'status');
      box.textContent = text;
      dialog.insertBefore(box, dialog.querySelector('.auth-switch'));
    };

    var busy = function (done) {
      var label = submit.textContent;
      var buttons = dialog.querySelectorAll('button');
      message('');
      buttons.forEach(function (b) { b.disabled = true; });
      submit.textContent = 'Đang xử lý...';
      setTimeout(function () {
        buttons.forEach(function (b) { b.disabled = false; });
        submit.textContent = label;
        done();
      }, 900);
    };

    if (google) google.addEventListener('click', function () {
      message('Đăng nhập Google đang chờ kích hoạt. Bạn có thể dùng Gmail và mật khẩu bên dưới.', 'info');
    });

    authForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (authForm.dataset.auth === 'signup' && authForm.password.value !== authForm.confirm.value) {
        message('Mật khẩu nhập lại không khớp.', 'error');
        authForm.confirm.focus();
        return;
      }
      busy(function () { message(NETWORK, 'error'); });
    });
  }
})();
