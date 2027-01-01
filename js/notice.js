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
      // 営業開始の日（1月7日）になった時点で消す
      endAt: '2027-01-07 00:00',
      title: '謹賀新年　新年は1月7日（木）より営業いたします',
      body:
        // 年賀の画像は題のすぐ下に出す
        '<img src="/images/nenga-2027.webp" width="793" height="1121" ' +
        'alt="謹賀新年。旧年中は格別のご厚情を賜り誠にありがとうございました。' +
        '本年も初心を忘れず、皆様とのご縁を大切に、より一層精進してまいります。' +
        '本年も変わらぬお付き合いのほどよろしくお願いいたします。令和九年 元旦 悠愉樹庵" ' +
        'class="block w-full h-auto mb-4 rounded">' +
        '【年末年始の休業のお知らせ】\n' +
        '・休業期間：<strong>12月28日（月）〜1月6日（水）</strong>\n' +
        '・営業開始：<strong>1月7日（木）11:00</strong>より\n\n' +
        '※1月6日（水）もお休みです。お間違えのないようお願いいたします。\n' +
        '※1月7日（木）からは通常どおり営業いたします（11:00〜15:00／日曜定休）。\n' +
        '※ご予約いただいたオードブルは、お約束の時間にお渡しいたします。\n\n' +
        'ご不便をおかけいたしますが、何卒よろしくお願い申し上げます。\n' +
        '皆さまのご来店を、スタッフ一同心よりお待ちしております。',
      titleEn: 'Happy New Year! We Reopen on Thursday, January 7',
      bodyEn:
        // 日本語と同じく、年賀の画像は題のすぐ下に出す
        '<img src="/images/nenga-2027.webp" width="793" height="1121" ' +
        'alt="New Year\'s greeting card from Yuyu-Juan (in Japanese), with two shisa ' +
        'lion-dogs dressed as sheep" class="block w-full h-auto mb-4 rounded">' +
        'Thank you very much for your support over the past year. ' +
        'We look forward to welcoming you again in 2027.\n\n' +
        '<strong>New Year holiday closure</strong>\n' +
        '• Closed: <strong>Monday, December 28 to Wednesday, January 6</strong>\n' +
        '• Reopening: <strong>Thursday, January 7 at 11:00</strong>\n\n' +
        '* Please note that we are also closed on Wednesday, January 6.\n' +
        '* From January 7, we will be open as usual (11:00 - 15:00, closed on Sundays).\n' +
        '* Pre-ordered party platters can still be picked up at the agreed time.\n\n' +
        'We apologize for any inconvenience, and thank you for your understanding.'
    }
  ]

};
