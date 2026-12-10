#!/usr/bin/env node
/* ============================================================
   validate-campaign.js — js/campaign-data.js の書き方チェック
   ============================================================
   使い方:  npm run validate:campaign

   ・追加のインストールは不要です（node だけで動きます）
   ・チェックする内容
       1) js/campaign-data.js が JavaScript として壊れていないか
       2) startAt / endAt の書式・実在しない日付・前後関係
       3) 題・本文・帯の名前・画像の書き忘れ（日本語と英語）
       4) 画像のファイルが images/ にあるか
       5) id の重なり
       6) 今この瞬間（日本時間）に、どの品が載るか
   ・問題があれば終了コード 1 で終わります。
   ・期間の判定には js/notice-modal.js の NoticePeriod をそのまま使うので、
     ここでの結果と本番のブラウザでの結果がずれることはありません。
   ============================================================ */

var fs = require('fs');
var path = require('path');
var vm = require('vm');

var ROOT = path.join(__dirname, '..');
var FILES = [
  { abs: path.join(ROOT, 'js', 'notice-modal.js'),  label: 'js/notice-modal.js' },
  { abs: path.join(ROOT, 'js', 'campaign-data.js'), label: 'js/campaign-data.js' }
];

var REQUIRED = ['title', 'body', 'bandLabel'];
var REQUIRED_EN = ['titleEn', 'bodyEn', 'bandLabelEn'];

var errors = [];
var warnings = [];
var lines = [];

function say(s) { lines.push(s); }

function load(file, sandbox) {
  var src;
  try {
    src = fs.readFileSync(file.abs, 'utf8');
  } catch (e) {
    errors.push(file.label + ' を読み込めません: ' + e.message);
    return false;
  }
  try {
    vm.runInNewContext(src, sandbox, { filename: file.label });
  } catch (e) {
    errors.push(
      file.label + ' が JavaScript として壊れています。\n' +
      '        ' + e.message + '\n' +
      '        （カンマ、シングルクォート、波かっこ { } の閉じ忘れがよくある原因です）'
    );
    return false;
  }
  return true;
}

function main() {
  var sandbox = {};
  if (!load(FILES[0], sandbox) || !sandbox.NoticePeriod) {
    errors.push('js/notice-modal.js から判定の仕組み（NoticePeriod）を読み込めませんでした。');
    return;
  }
  if (!load(FILES[1], sandbox)) return;

  var NP = sandbox.NoticePeriod;
  var data = sandbox.campaignData;
  var nowMs = Date.now();

  say('現在の日本時間: ' + NP.formatJst(nowMs));
  say('');

  if (!data || typeof data !== 'object') {
    errors.push('js/campaign-data.js に campaignData が見つかりません。');
    return;
  }
  if (!Array.isArray(data.items)) {
    errors.push('campaignData.items が配列ではありません。[ ] で囲ってください。');
    return;
  }
  if (data.items.length === 0) {
    say('品は 0 件です（items: []）。帯とヘッダーの入口は出ず、ページには「ご案内はありません」と出ます。');
    return;
  }

  var seenIds = {};
  var visibleCount = 0;

  // 配列の空き（カンマが多いときにできる）を飛ばさないよう、番号で1つずつ見る
  for (var i = 0; i < data.items.length; i++) {
    var item = data.items[i];
    var label = '[' + (i + 1) + '/' + data.items.length + '] ';
    var where = 'items[' + i + ']';

    if (!item || typeof item !== 'object') {
      errors.push(where + ' が空です。カンマが1つ多くないか確認してください。');
      say(label + '(空)');
      say('');
      continue;
    }

    say(label + '「' + (item.title || '(題が未設定)') + '」');
    say('      startAt: ' + (item.startAt === undefined ? '(未指定)' : '\'' + item.startAt + '\'') +
        '   endAt: ' + (item.endAt === undefined ? '(未指定)' : '\'' + item.endAt + '\''));

    REQUIRED.forEach(function(key) {
      if (!item[key]) errors.push(where + ' に ' + key + ' がありません。');
    });
    REQUIRED_EN.forEach(function(key) {
      if (!item[key]) warnings.push(where + ' に ' + key + ' がありません（英語のページに日本語がそのまま出ます）。');
    });

    if (item.id) {
      if (!/^[a-z0-9-]+$/.test(item.id)) errors.push(where + ' の id は英小文字・数字・- だけで書いてください（値: ' + item.id + '）。');
      if (seenIds[item.id]) errors.push(where + ' の id「' + item.id + '」が、ほかの品と重なっています。');
      seenIds[item.id] = true;
    } else {
      warnings.push(where + ' に id がありません（ページ内の目印へのリンクが使えません）。');
    }

    if (item.image) {
      if (!/^\/images\//.test(item.image)) {
        errors.push(where + ' の image は /images/ から始めてください（値: ' + item.image + '）。');
      } else if (!fs.existsSync(path.join(ROOT, item.image.replace(/^\//, '')))) {
        errors.push(where + ' の画像が見つかりません: ' + item.image);
      }
      if (!item.imageWidth || !item.imageHeight) warnings.push(where + ' に imageWidth / imageHeight がありません（読み込み中に画面がずれます）。');
      if (!item.imageAlt) errors.push(where + ' に imageAlt（画像の説明）がありません。');
      if (!item.imageAltEn) warnings.push(where + ' に imageAltEn がありません。');
    }

    var r = NP.evaluate(item, nowMs);
    if (r.errors.length > 0) {
      r.errors.forEach(function(msg) { errors.push(where + '（' + (item.title || '題が未設定') + '） の ' + msg); });
      say('      → いま 載らない（書き方に誤りがあります）');
    } else if (r.isVisible) {
      visibleCount++;
      say('      → いま 載っている' +
          (r.endMs === Infinity ? '（終わりの日時なし。手で消すまで載り続けます）'
                                : '（' + NP.formatJst(r.endMs) + ' に消えます）'));
    } else if (nowMs < r.startMs) {
      say('      → いま 載らない（' + NP.formatJst(r.startMs) + ' から載ります）');
    } else {
      say('      → いま 載らない（' + NP.formatJst(r.endMs) + ' に終了済み）');
    }
    say('');
  }

  if (visibleCount === 0 && errors.length === 0) {
    warnings.push('いま載る品は 1 件もありません。帯とヘッダーの入口は出ません。日付を確認してください。');
  }
}

main();

console.log('=== 期間限定のご案内のチェック ===');
console.log('');
lines.forEach(function(l) { console.log(l); });

if (warnings.length > 0) {
  console.log('--- 注意 ---');
  warnings.forEach(function(w) { console.log('  ! ' + w); });
  console.log('');
}

if (errors.length > 0) {
  console.log('--- エラー ---');
  errors.forEach(function(e) { console.log('  x ' + e); });
  console.log('');
  console.log('エラーが ' + errors.length + ' 件あります。直してから push してください。');
  process.exit(1);
}

console.log('問題は見つかりませんでした。');
process.exit(0);
