/* ============================================================
   notice.js — お知らせモーダル設定
   ============================================================
   【使い方】
   お知らせがある場合 → notices 配列にオブジェクトを追加
   お知らせがない場合 → notices を空配列 [] にする

   編集後は GitHub にプッシュするだけで反映されます。
   npm run build:css は不要です（JSファイルのため）。

   ------------------------------------------------------------
   【表示する期間を決めたいとき（書かなくても構いません）】

     startAt … 掲載を始める日時。書かなければ「すぐ表示」
     endAt   … 掲載を終える日時。書かなければ「無期限」
               （これまでどおり、消したいときに手で消す使い方）

   ・書き方は '2026-08-09 09:00' か '2026-08-09' の2通りだけ。
     時刻を省くと、その日の 00:00 になります。
   ・時刻はすべて日本時間です。海外から見ても日本時間で判定されます。
   ・endAt に書いた時刻ちょうどに消えます。その時刻は含みません。
       例）8月8日いっぱい出したい   → endAt: '2026-08-09 00:00'
       例）8月8日の朝9時で消したい → endAt: '2026-08-08 09:00'
   ・使わないときは startAt / endAt の行ごと消してください。
   ・書き方を間違えると、そのお知らせは念のため表示されません。
     プッシュする前に `npm run validate:notice` で確かめられます。
   ・急ぎのお知らせは startAt / endAt を付けずに出してください。
     書き間違いで消える心配がなく、そのほうが確実です。

   【書き方の例】
     {
       startAt: '2026-08-07 09:00',
       endAt:   '2026-08-09 00:00',
       title:   'お知らせのタイトル',
       body:    '本文',
       titleEn: 'Title in English',
       bodyEn:  'Body in English'
     }
   ============================================================ */

var noticeData = {

  // お知らせ一覧（複数件OK）
  // 空配列 [] にするとモーダルは表示されません
  notices: [
    {
      // ご予約受付の締切（12月26日）いっぱいで消す
      endAt: '2026-12-27 00:00',
      title: '12月26日（土）まで、年越しそばのお持ち帰りのご予約受付中です。',
      body:
        // チラシの画像は題のすぐ下に出す（12/5 本人の指示）
        '<img src="/images/toshikoshi-soba-2026.webp" width="1055" height="1491" ' +
        'alt="年越しそばのチラシ。3食セット3,500円（税込）、ご予約受付は12月26日（土）まで、' +
        'お受け渡しは12月28日（月）から31日（木）まで、店舗のみ" class="block w-full h-auto mb-4 rounded">' +
        'いつも悠愉樹庵をご利用いただき、誠にありがとうございます。\n\n' +
        'お店の味をご自宅で。人気のそば3種を、年越しそば用にご用意しました' +
        '（<strong>限定300食</strong>）。\n\n' +
        '【3食セット】<strong>3,500円</strong>（税込）\n' +
        '悠愉そば・三枚肉そば・テビチそば（各1食）\n\n' +
        '【単品（1食ずつのご注文）】\n' +
        '・悠愉そば　1,300円（税込）\n' +
        '・三枚肉そば　1,000円（税込）\n' +
        '・テビチそば　1,300円（税込）\n\n' +
        '・ご予約受付：<strong>12月26日（土）まで</strong>\n' +
        '・お受け渡し：<strong>12月28日（月）〜31日（木）</strong>\n' +
        '・お受け渡しは店舗のみとなります。\n' +
        '・お支払いは現金のみです。\n\n' +
        'ご注文は、店頭、お電話（<a href="tel:098-895-2280" class="underline">098-895-2280</a>）、' +
        'InstagramのDM（<a href="https://www.instagram.com/yuyu_jyuan/" target="_blank" rel="noopener" ' +
        'class="underline">@yuyu_jyuan</a>）にてお待ちしております。\n\n' +
        '※写真はイメージです。\n' +
        '※数量限定のため、売り切れの際はご了承ください。',
      titleEn: 'Toshikoshi Soba (New Year\'s Eve Noodles) to Take Home: Order by Saturday, December 26',
      bodyEn:
        // 日本語と同じく、チラシの画像は題のすぐ下に出す
        '<img src="/images/toshikoshi-soba-2026.webp" width="1055" height="1491" ' +
        'alt="Flyer for New Year\'s Eve soba to take home. Set of three: 3,500 yen (tax included). ' +
        'Order by Saturday, December 26. Pick-up at the restaurant from Monday, December 28 ' +
        'to Thursday, December 31." class="block w-full h-auto mb-4 rounded">' +
        'Thank you very much for your continued patronage of Yuyu-Juan.\n\n' +
        'Enjoy the taste of our restaurant at home. We have prepared three of our popular soba ' +
        'for New Year\'s Eve (<strong>limited to 300 servings</strong>).\n\n' +
        '<strong>Set of three: 3,500 yen</strong> (tax included)\n' +
        'One each of Yuyu Soba, Pork Belly Soba and Tebichi Soba (Pig\'s Feet)\n\n' +
        'Single servings (tax included):\n' +
        '• Yuyu Soba: 1,300 yen\n' +
        '• Pork Belly Soba: 1,000 yen\n' +
        '• Tebichi Soba (Pig\'s Feet): 1,300 yen\n\n' +
        '• Order by: <strong>Saturday, December 26</strong>\n' +
        '• Pick-up: <strong>Monday, December 28 to Thursday, December 31</strong>\n' +
        '• Pick-up at the restaurant only.\n' +
        '• Cash only.\n\n' +
        'To order, please visit the restaurant, call us ' +
        '(<a href="tel:+81988952280" class="underline">+81-98-895-2280</a>), ' +
        'or send us a direct message on Instagram ' +
        '(<a href="https://www.instagram.com/yuyu_jyuan/" target="_blank" rel="noopener" ' +
        'class="underline">@yuyu_jyuan</a>).\n\n' +
        '* Photos are for illustration only.\n' +
        '* Quantities are limited, so items may sell out.'
    }
  ]

};
