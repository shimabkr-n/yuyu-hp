/* ============================================================
   campaign.js — 期間限定のご案内（ページ・トップの帯・ヘッダーの入口）
   ============================================================
   ・中身は js/campaign-data.js に書きます。このファイルは仕組み側なので、
     普段は触りません。
   ・載せる期間の判定は、お知らせの窓と同じ NoticePeriod（js/notice-modal.js）を
     そのまま使います。日本時間で判定し、閲覧者の端末の時計の地域には左右されません。
   ・読み込み順： campaign-data.js → notice-modal.js → campaign.js の順に書く。
     期間限定のページは campaign-data.js を defer なし、トップ（日英）は 3つとも defer で読む。
     defer のものは書いた順に動くので、どちらでも campaign.js より先に中身が読み込まれる
   ・HTML の目印（どれも無ければ何もしません）
       data-campaign-link       … ヘッダーの「期間限定」。載せる品があるときだけ出す
       data-campaign-band       … トップの写真の下の帯。載せる品があるときだけ出す
       data-campaign-band-list  … 帯の中の品名の並び（<ul>）
       data-campaign-list       … 期間限定のページの一覧
       data-campaign-empty      … 載せる品が無いときにページに出す文
   ・隠しておく要素は、hidden 属性か hidden クラスのどちらかで隠しておく。
     出すときは両方とも外す。
   ============================================================ */
(function() {
  // 検証スクリプト（node）から読み込まれた場合は、何もしない
  if (typeof document === 'undefined') return;

  function all(selector) {
    return Array.prototype.slice.call(document.querySelectorAll(selector));
  }

  function show(el) {
    el.removeAttribute('hidden');
    el.classList.remove('hidden');
  }

  function init() {
    if (typeof NoticePeriod === 'undefined') return;

    var source = (typeof campaignData !== 'undefined' && campaignData) ? campaignData.items : [];
    // 期間内の品だけに絞る（期間外・書き方の誤りはここで外れる）
    var items = NoticePeriod.filter(source, Date.now());

    var isJa = (document.documentElement.lang === 'ja');
    // 英語の文が無い品は、日本語をそのまま出す
    function pick(item, key) {
      return (isJa ? item[key] : (item[key + 'En'] || item[key])) || '';
    }

    // ---- ヘッダーの入口と、トップの帯 ----
    if (items.length > 0) {
      all('[data-campaign-link]').forEach(show);

      all('[data-campaign-band-list]').forEach(function(list) {
        items.forEach(function(item) {
          var li = document.createElement('li');
          li.textContent = '・' + pick(item, 'bandLabel');
          list.appendChild(li);
        });
      });
      all('[data-campaign-band]').forEach(show);
    }

    // ---- 期間限定のページ ----
    var listEl = document.querySelector('[data-campaign-list]');
    if (!listEl) return;

    if (items.length === 0) {
      all('[data-campaign-empty]').forEach(show);
      return;
    }

    items.forEach(function(item, i) {
      var article = document.createElement('article');
      article.className = 'bg-white rounded-lg shadow p-5 md:p-8';
      if (item.id) article.id = item.id;

      var h2 = document.createElement('h2');
      h2.className = 'text-2xl md:text-3xl font-bold text-red-700 mb-2';
      h2.textContent = pick(item, 'title');
      article.appendChild(h2);

      var period = pick(item, 'period');
      if (period) {
        var p = document.createElement('p');
        p.className = 'font-bold text-gray-800 mb-5';
        p.textContent = period;
        article.appendChild(p);
      }

      if (item.image) {
        var img = document.createElement('img');
        img.src = item.image;
        if (item.imageWidth) img.width = item.imageWidth;
        if (item.imageHeight) img.height = item.imageHeight;
        img.alt = pick(item, 'imageAlt');
        img.className = 'block w-full md:max-w-lg h-auto mx-auto mb-6 rounded shadow';
        // 1件目は画面の上に出るのですぐ読む。2件目からは見えるところまで来てから読む
        if (i > 0) img.loading = 'lazy';
        article.appendChild(img);
      }

      var body = document.createElement('div');
      body.className = 'leading-relaxed text-gray-800';
      // 本文は campaign-data.js に書いた HTML（お知らせの窓と同じ扱い）
      body.innerHTML = pick(item, 'body').replace(/\n/g, '<br>');
      article.appendChild(body);

      listEl.appendChild(article);
    });

    // アドレスの # が品の目印を指しているとき（例: /campaign/#shimaninjin-2026）は、そこへ移る。
    // 中身を後から足すので、ブラウザの自動の移動が効かないため
    if (location.hash) {
      var target = null;
      try {
        target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      } catch (e) {
        // # の後ろが壊れた文字（例: #%E0%A4）のときは移らない
      }
      if (target && listEl.contains(target)) target.scrollIntoView();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
