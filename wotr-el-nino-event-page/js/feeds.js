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
 *     Each tile opens its post. Only the first six are shown, in the order listed.
 *     Entries can be the post's full link (as copied from Instagram or from
 *     LinkedIn's "Copy link to post"; anything after the "?" is ignored) or
 *     just its ID. To add a post:
 *       Instagram  https://www.instagram.com/p/DgudMHpiNLU/  ->  'DgudMHpiNLU'
 *                  (reels work the same: /reel/Dg7HWnpun3F/  ->  'Dg7HWnpun3F')
 *       LinkedIn   ...-activity-7538543428914089984-eQAF   ->  '7538543428914089984'
 *                  (or "Embed this post" on LinkedIn, and take the number from urn:li:activity:...)
 */
var WOTR_FEEDS = {
  instagram: {
    widget: '',
    posts: [
      'https://www.instagram.com/p/DYwjHs7COYE/',    // May
      'https://www.instagram.com/reel/DYPLRJVuO68/', // May
      'https://www.instagram.com/p/DZ7MvjKCCGS/',    // June
      'https://www.instagram.com/p/DZM7U03CPqf/',    // June
      'https://www.instagram.com/reel/DZZ1kAXOqUQ/', // June
      'https://www.instagram.com/reel/DaC6JaYpHIP/'  // June
    ],
    more: 'https://www.instagram.com/wotr.india/',
    moreText: 'See all posts on Instagram'
  },
  linkedin: {
    widget: '',
    posts: [
      'https://www.linkedin.com/posts/octoberheat-elnino-climateadaptation-ugcPost-7521875844538187776-AWTO/',
      'https://www.linkedin.com/posts/blog-climatechange-elnino-share-7521857137157963776-joW9/',
      'https://www.linkedin.com/posts/fromthefield-watersecurity-groupirrigationwell-ugcPost-7526934100298035200-W7uY/',
      'https://www.linkedin.com/posts/drought2026-watergovernance-watergovernancestandard-share-7516816039008083970-PFri/',
      'https://www.linkedin.com/posts/fromthefield-watersheddevelopment-watersecurity-ugcPost-7508111023363751936-lALW/',
      'https://www.linkedin.com/posts/newproject-integratedlivelihoods-watersecurity-ugcPost-7488530577181155329-HpsH/'
    ],
    more: 'https://www.linkedin.com/company/watershed-organisation-trust-wotr/posts/',
    moreText: 'See all posts on LinkedIn'
  }
};

(function () {
  var MAX = 6;   // tiles shown: 3 columns x 2 rows
  var W = 400;   // width each embed is drawn at before it is scaled to the tile

  // ID from an Instagram link (/p/ID/, /reel/ID/ or /tv/ID/), or the ID itself.
  function igId(v) {
    var m = /instagram\.com\/(?:p|reel|tv)\/([^/?#]+)/.exec(v);
    return m ? m[1] : v;
  }

  // LinkedIn post URN from a post link (...-ugcPost-123-, ...-share-123-, ...-activity-123-),
  // or from a bare activity number.
  function liUrn(v) {
    var m = /(ugcPost|share|activity)[-:](\d+)/.exec(v);
    return m ? 'urn:li:' + m[1] + ':' + m[2] : 'urn:li:activity:' + v;
  }

  // How each platform's official embed is cropped to just its photo or video.
  //   top: height of the embed's own header, hidden above the tile
  //   h:   height of the media below it when the embed is W wide
  var KIND = {
    instagram: {
      src: function (id) { return 'https://www.instagram.com/p/' + igId(id) + '/embed/'; },
      href: function (id) { return /^https?:/.test(id) ? id.split('?')[0] : 'https://www.instagram.com/p/' + id + '/'; },
      name: 'Instagram', top: 54, h: 500           // 4:5 media frame (posts and reels)
    },
    linkedin: {
      src: function (id) { return 'https://www.linkedin.com/embed/feed/update/' + liUrn(id) + '?compact=1'; },
      href: function (id) { return /^https?:/.test(id) ? id.split('?')[0] : 'https://www.linkedin.com/feed/update/' + liUrn(id) + '/'; },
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
