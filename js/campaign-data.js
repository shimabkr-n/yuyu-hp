/* ============================================================
   campaign-data.js — 期間限定のご案内（/campaign/ と /en/campaign/）の中身
   ============================================================
   【これは何か】
   ・期間限定のページ、トップの写真の下の帯、ヘッダーの「期間限定」は、
     すべてこのファイルの items を読んで出ます（日本語・英語共通）。
   ・載せる品が1つも無いときは、帯とヘッダーの入口は自動で消え、
     ページには「ただいま、期間限定のご案内はありません。」と出ます。
   ・開くと出るお知らせの窓（js/notice.js）とは別のものです。
     同じ催しを両方に出すときは、両方を直してください（売り切れのときなど）。

   【表示する期間】
   ・書き方は js/notice.js と同じです（startAt / endAt・日本時間・どちらも省略可）。
       例）12月26日いっぱい出したい → endAt: '2026-12-27 00:00'
   ・endAt の時刻ちょうどに消えます。その時刻は含みません。
   ・書き方を間違えると、その品は念のため表示されません。
     プッシュする前に `npm run validate:campaign` で確かめてください。

   【1件の書き方】
     {
       id:          'ページ内の目印（英小文字・数字・-）',
       endAt:       '2026-12-27 00:00',
       title:       '題',                  titleEn:     'Title',
       period:      '期間の1行',            periodEn:    'Period line',
       bandLabel:   '帯に出す短い名前',      bandLabelEn: 'Short name for the band',
       image:       '/images/xxx.webp',  imageWidth: 1054, imageHeight: 1492,
       imageAlt:    '画像の説明',            imageAltEn:  'Image description',
       body:        '本文（HTML 可・\n で改行）',
       bodyEn:      'Body in English'
     }
   ・並び順は、ここに書いた順です。
   ・新しい品を足したら、index.html・en/index.html（scripts/build-i18n.js）・
     campaign/index.html・en/campaign/index.html の campaign-data.js?v= の番号も上げてください。
   ============================================================ */

var campaignData = {

  items: [
    {
      // 提供期間の最終日（12月26日）いっぱいで消す
      id: 'shimaninjin-2026',
      endAt: '2026-12-27 00:00',
      title: '島にんじん入りてびち汁定食',
      period: '提供期間：12月11日（金）〜26日（土）',
      bandLabel: '島にんじん入りてびち汁定食（12月11日〜26日）',
      image: '/images/shimaninjin-2026.webp',
      imageWidth: 1054,
      imageHeight: 1492,
      imageAlt: '中城村 島にんじんウィークのチラシ。島にんじん入りてびち汁定食、1,300円（税込）、' +
        '提供期間は12月11日（金）から26日（土）まで',
      body:
        '【中城村 島にんじんウィーク】期間限定\n\n' +
        '旬の中城村産島にんじんと、じっくり煮込んだてびち。\n' +
        '今だけの地元の味をお楽しみください。\n\n' +
        '<strong>1,300円</strong>（税込）\n\n' +
        '【お品書き】\n' +
        '・島にんじん入りてびち汁\n' +
        '・もずく天ぷら\n' +
        '・もずく酢\n' +
        '・ジーマミ豆腐\n' +
        '・ごはん（白米・じゅーしー・玄米のいずれかをお選びいただけます）\n\n' +
        '・提供期間：<strong>12月11日（金）〜26日（土）</strong>\n' +
        '・営業時間：11:00〜15:00\n' +
        '・日曜日は定休日です（期間中は12月13日・20日がお休みです）。\n' +
        '・お支払いは現金のみです。\n' +
        '・アレルギーについては、お店にお尋ねください。',
      titleEn: 'Tebichi (Pig\'s Feet) Soup Set Meal with Shima Ninjin (Island Carrots)',
      periodEn: 'Available: Friday, December 11 to Saturday, December 26',
      bandLabelEn: 'Tebichi (Pig\'s Feet) Soup Set Meal with Island Carrots (December 11 to 26)',
      imageAltEn: 'Flyer for Nakagusuku Village Shima Ninjin Week. Tebichi soup set meal with ' +
        'island carrots, 1,300 yen (tax included), available from Friday, December 11 to Saturday, December 26.',
      bodyEn:
        '<strong>Nakagusuku Village Shima Ninjin Week</strong> (limited time only)\n\n' +
        'Seasonal shima ninjin (Okinawan island carrots) from Nakagusuku Village, ' +
        'paired with slowly simmered tebichi (pig\'s feet). Enjoy this local flavor while it lasts.\n\n' +
        '<strong>1,300 yen</strong> (tax included)\n\n' +
        'The set includes:\n' +
        '• Tebichi soup with island carrots\n' +
        '• Mozuku tempura (seaweed fritters)\n' +
        '• Mozuku seaweed vinegar\n' +
        '• Jimami tofu (PEANUT tofu)\n' +
        '• Rice: choose white rice, jushii (Okinawan mixed rice) or brown rice\n\n' +
        '• Available: <strong>Friday, December 11 to Saturday, December 26</strong>\n' +
        '• Hours: 11:00 to 15:00\n' +
        '• Closed on Sundays (December 13 and 20 during this period).\n' +
        '• Cash only.\n' +
        '• For allergy information, please ask our staff.'
    },
    {
      // ご予約受付の締切（12月26日）いっぱいで消す。js/notice.js の年越しそばの告知と同じ中身
      id: 'toshikoshi-soba-2026',
      endAt: '2026-12-27 00:00',
      title: '年越しそばのお持ち帰り',
      period: 'ご予約受付：12月26日（土）まで',
      bandLabel: '年越しそばのお持ち帰り（ご予約は12月26日まで）',
      image: '/images/toshikoshi-soba-2026.webp',
      imageWidth: 1055,
      imageHeight: 1491,
      imageAlt: '年越しそばのチラシ。3食セット3,500円（税込）、ご予約受付は12月26日（土）まで、' +
        'お受け渡しは12月28日（月）から31日（木）まで、店舗のみ',
      body:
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
        'ご注文は、店頭、お電話（<a href="tel:098-895-2280" class="underline" data-track="tel">098-895-2280</a>）、' +
        'InstagramのDM（<a href="https://www.instagram.com/yuyu_jyuan/" target="_blank" rel="noopener" ' +
        'class="underline">@yuyu_jyuan</a>）にてお待ちしております。\n\n' +
        '※写真はイメージです。\n' +
        '※数量限定のため、売り切れの際はご了承ください。',
      titleEn: 'Toshikoshi Soba (New Year\'s Eve Noodles) to Take Home',
      periodEn: 'Order by Saturday, December 26',
      bandLabelEn: 'New Year\'s Eve soba to take home (order by December 26)',
      imageAltEn: 'Flyer for New Year\'s Eve soba to take home. Set of three: 3,500 yen (tax included). ' +
        'Order by Saturday, December 26. Pick-up at the restaurant from Monday, December 28 ' +
        'to Thursday, December 31.',
      bodyEn:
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
        '(<a href="tel:+81988952280" class="underline" data-track="tel">+81-98-895-2280</a>), ' +
        'or send us a direct message on Instagram ' +
        '(<a href="https://www.instagram.com/yuyu_jyuan/" target="_blank" rel="noopener" ' +
        'class="underline">@yuyu_jyuan</a>).\n\n' +
        '* Photos are for illustration only.\n' +
        '* Quantities are limited, so items may sell out.'
    }
  ]

};
