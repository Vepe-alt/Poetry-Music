document.addEventListener('DOMContentLoaded', function () {
  initMobileNav();
  initRevealAnimations();
  initAudioPlayers();
  initFilterBar();
  initFeedbackForm();
  initSubscribeForm();
  highlightActiveNav();
  initMagneticButtons();
});

function initMobileNav() {
  var toggle = document.querySelector('.nav-toggle');
  var navList = document.querySelector('.nav-list');
  if (!toggle || !navList) return;

  toggle.addEventListener('click', function (e) {
    e.stopPropagation();
    navList.classList.toggle('open');
    toggle.textContent = navList.classList.contains('open') ? '✕' : '☰';
    document.body.style.overflow = navList.classList.contains('open') ? 'hidden' : '';
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.header-inner') && navList.classList.contains('open')) {
      navList.classList.remove('open');
      toggle.textContent = '☰';
      document.body.style.overflow = '';
    }
  });
}

function initRevealAnimations() {
  var reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(function (el) {
    observer.observe(el);
  });
}

function initAudioPlayers() {
  document.querySelectorAll('audio').forEach(function (audio) {
    audio.addEventListener('error', function () {
      var source = audio.querySelector('source');
      var existing = audio.parentNode.querySelector('.audio-error');
      if (existing) return;
      var msg = document.createElement('p');
      msg.className = 'audio-error';
      msg.style.cssText = 'margin-top:12px;font-size:0.85rem;color:var(--accent-amber);';
      msg.textContent = source
        ? 'Файл не найден: ' + source.src.split('/').pop()
        : 'Аудиофайл не загружен. Добавьте файл .mp3 в папку assets/';
      audio.parentNode.appendChild(msg);
    });
  });
}

function initFilterBar() {
  var searchInput = document.getElementById('searchInput');
  var genreFilter = document.getElementById('genreFilter');
  var songsContainer = document.getElementById('songsContainer');
  if (!searchInput || !songsContainer) return;

  function filterSongs() {
    var query = searchInput.value.toLowerCase().trim();
    var genre = genreFilter ? genreFilter.value : '';
    var cards = songsContainer.querySelectorAll('.song-card');

    var hasVisible = false;
    cards.forEach(function (card) {
      var title = card.dataset.title ? card.dataset.title.toLowerCase() : '';
      var poet = card.dataset.poet ? card.dataset.poet.toLowerCase() : '';
      var cardGenre = card.dataset.genre || '';
      var matchesSearch = title.includes(query) || poet.includes(query);
      var matchesGenre = !genre || cardGenre === genre;

      if (matchesSearch && matchesGenre) {
        card.style.display = '';
        hasVisible = true;
      } else {
        card.style.display = 'none';
      }
    });

    var emptyState = songsContainer.querySelector('.empty-state');
    if (!hasVisible) {
      if (!emptyState) {
        var empty = document.createElement('div');
        empty.className = 'empty-state';
        empty.innerHTML =
          '<div class="icon">🎵</div><h3>Ничего не найдено</h3><p>Попробуйте изменить параметры поиска</p>';
        songsContainer.appendChild(empty);
      } else {
        emptyState.style.display = '';
      }
    } else if (emptyState) {
      emptyState.style.display = 'none';
    }
  }

  searchInput.addEventListener('input', filterSongs);
  if (genreFilter) {
    genreFilter.addEventListener('change', filterSongs);
  }
}

function initFeedbackForm() {
  var form = document.getElementById('feedbackForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var success = document.getElementById('feedbackSuccess');
    if (success) {
      success.style.display = 'block';
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    form.reset();
    setTimeout(function () {
      if (success) {
        success.style.opacity = '0';
        setTimeout(function () {
          success.style.display = 'none';
          success.style.opacity = '1';
        }, 400);
      }
    }, 5000);
  });
}

function initSubscribeForm() {
  var form = document.getElementById('subscribeForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var input = form.querySelector('input');
    var success = document.getElementById('subscribeSuccess');
    if (success) {
      success.style.display = 'block';
      success.style.opacity = '1';
    }
    if (input) input.value = '';
    setTimeout(function () {
      if (success) {
        success.style.opacity = '0';
        setTimeout(function () {
          success.style.display = 'none';
          success.style.opacity = '1';
        }, 400);
      }
    }, 4000);
  });
}

function highlightActiveNav() {
  var path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-list a').forEach(function (link) {
    link.classList.remove('active');
    var href = link.getAttribute('href').split('/').pop();
    if (href === path) {
      link.classList.add('active');
    }
  });
}

function initMagneticButtons() {
  document.querySelectorAll('.btn').forEach(function (btn) {
    btn.addEventListener('mousemove', function (e) {
      var rect = btn.getBoundingClientRect();
      var x = e.clientX - rect.left - rect.width / 2;
      var y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = 'translate(' + (x * 0.1) + 'px, ' + (y * 0.1) + 'px)';
    });

    btn.addEventListener('mouseleave', function () {
      btn.style.transform = '';
    });
  });
}
