/* Follow WOTR: Instagram and LinkedIn feeds.
 *
 * Each platform has two ways to fill its card:
 *
 *  1. widget: paste the embed code from a live-feed service (Behold, Elfsight,
 *     SociableKIT, Juicer, Curator...). When set, it is used instead of the
 *     post list and the card updates on its own as WOTR posts.
 *
 *  2. posts: the six newest WOTR posts, shown as a 3 x 2 grid of photo tiles
 *     (like an Instagram profile) built from the platforms' official embeds.
 *     Each tile opens its post. Newest first; only the first six are shown. To add a post, copy its link and paste the ID here:
 *       Instagram  https://www.instagram.com/p/DgudMHpiNLU/  ->  'DgudMHpiNLU'
 *                  (reels work the same: /reel/Dg7HWnpun3F/  ->  'Dg7HWnpun3F')
 *       LinkedIn   ...-activity-7538543428914089984-eQAF   ->  '7538543428914089984'
 *                  (or "Embed this post" on LinkedIn, and take the number from urn:li:activity:...)
 */
var WOTR_FEEDS = {
  instagram: {
    widget: '',
    posts: [
      'Dg7HWnpun3F', // 14 Dec 2026
      'DgzhKzCsRgf', // 11 Dec 2026
      'Dgw8bjmCJ4y', // 10 Dec 2026
      'DgudMHpiNLU', //  9 Dec 2026
      'Dgry6zeNgdN', //  8 Dec 2026
      'DghflgaiLnv'  //  4 Dec 2026
    ],
    more: 'https://www.instagram.com/wotr.india/',
    moreText: 'See all posts on Instagram'
  },
  linkedin: {
    widget: '',
    posts: [
      '7538543428914089984', // A Roof's Worth of Rain (Kharepat)
      '7538181121642033152', // #ElNiño2026 Andhra Pradesh check dams
      '7536731676144521219', // Partner visit to Gadchiroli
      '7536369191856300032', // W-CReS training: watershed ecology
      '7536006660994293762', // FPO Impact Award
      '7534564664681254913'  // #ElNiño2026 Karnataka
    ],
    more: 'https://www.linkedin.com/company/watershed-organisation-trust-wotr/posts/',
    moreText: 'See all posts on LinkedIn'
  }
};

(function () {
  var MAX = 6;   // tiles shown: 3 columns x 2 rows
  var W = 400;   // width each embed is drawn at before it is scaled to the tile

  // How each platform's official embed is cropped to just its photo or video.
  //   top: height of the embed's own header, hidden above the tile
  //   h:   height of the media below it when the embed is W wide
  var KIND = {
    instagram: {
      src: function (id) { return 'https://www.instagram.com/p/' + id + '/embed/'; },
      href: function (id) { return 'https://www.instagram.com/p/' + id + '/'; },
      name: 'Instagram', top: 54, h: 500           // 4:5 media frame (posts and reels)
    },
    linkedin: {
      src: function (id) { return 'https://www.linkedin.com/embed/feed/update/urn:li:activity:' + id + '?compact=1'; },
      href: function (id) { return 'https://www.linkedin.com/feed/update/urn:li:activity:' + id + '/'; },
      name: 'LinkedIn', top: 0, h: 340             // compact embed starts with the post's media; 340 hides its carousel dots
    }
  };

  // Put widget code in the page and run its <script> tags (innerHTML alone does not run them).
  function mountWidget(body, html) {
    body.innerHTML = '<div class="feed-widget">' + html + '</div>';
    body.querySelectorAll('script').forEach(function (old) {
      var s = document.createElement('script');
      for (var i = 0; i < old.attributes.length; i++) s.setAttribute(old.attributes[i].name, old.attributes[i].value);
      s.text = old.text;
      old.parentNode.replaceChild(s, old);
    });
  }

  function mountGrid(body, kind, cfg) {
    var k = KIND[kind];
    var grid = document.createElement('ul');
    grid.className = 'feed-grid ' + kind;
    grid.setAttribute('aria-label', 'Latest WOTR posts on ' + k.name);
    grid.style.setProperty('--ratio', W + ' / ' + k.h);
    cfg.posts.slice(0, MAX).forEach(function (id, i) {
      var li = document.createElement('li');
      li.className = 'feed-tile';
      var f = document.createElement('iframe');
      f.src = k.src(id);
      f.title = k.name + ' post ' + (i + 1) + ' by WOTR';
      f.loading = 'lazy';
      f.tabIndex = -1;
      f.setAttribute('aria-hidden', 'true');
      f.setAttribute('scrolling', 'no');
      f.setAttribute('frameborder', '0');
      f.style.width = W + 'px';
      f.style.height = (k.top + k.h) + 'px';
      f.style.setProperty('--top', -k.top + 'px');
      var a = document.createElement('a');
      a.href = k.href(id);
      a.target = '_blank';
      a.rel = 'noopener';
      a.setAttribute('aria-label', 'Open WOTR ' + k.name + ' post ' + (i + 1) + ' (opens in a new tab)');
      li.appendChild(f);
      li.appendChild(a);
      grid.appendChild(li);
    });
    body.innerHTML = '';
    body.appendChild(grid);
    var more = document.createElement('a');
    more.className = 'feed-more';
    more.href = cfg.more;
    more.target = '_blank';
    more.rel = 'noopener';
    more.textContent = cfg.moreText + ' →';
    body.appendChild(more);

    // Scale every embed to the tile's current width.
    var fit = function () {
      var t = grid.querySelector('.feed-tile');
      if (t) grid.style.setProperty('--s', t.clientWidth / W);
    };
    fit();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(grid);
    else window.addEventListener('resize', fit);
  }

  document.querySelectorAll('.feed-body[data-feed]').forEach(function (body) {
    var kind = body.getAttribute('data-feed');
    var cfg = WOTR_FEEDS[kind];
    if (!cfg || !KIND[kind]) return;
    if (cfg.widget && cfg.widget.trim()) mountWidget(body, cfg.widget);
    else if (cfg.posts && cfg.posts.length) mountGrid(body, kind, cfg);
    else return;
    body.classList.add('live');
  });
})();
