/* 資格ルート診断：診断結果の「次の1手」表示
 * 使い方（index.html に貼るだけ）:
 *   1. 診断結果のセクションに <div id="next-step"></div> を置く
 *   2. このファイルを読み込む: <script src="/next-step.js" defer></script>
 *   3. 診断結果が出たあとに renderNextSteps('next-step', top3Names) を呼ぶ
 *      top3Names は診断で出た上位3資格の名前の配列です。例:
 *      renderNextSteps('next-step', ['ITパスポート', '日商簿記3級', 'FP3級'])
 * 候補にない資格が来ても、汎用の案内を出します。診断の判定そのものは変えません。
 */
(function () {
  'use strict';

  var ROUTES = {
    'ITパスポート': { next: '基本情報技術者', months: '半年程度', reason: 'ITの基礎を深めたい人向け。開発・運用の仕事を目指すなら次の一手です。', guide: '/qualifications/', study: '/study/' },
    '基本情報技術者': { next: '応用情報技術者', months: '1年前後', reason: '設計・開発の知識を広げたい人向け。科目Bの考え方に慣れてから進むと無理がありません。', guide: '/qualifications/', study: null },
    '情報セキュリティマネジメント': { next: '基本情報技術者', months: '半年程度', reason: '管理・運用から技術の基礎へ広げたい人向け。', guide: '/qualifications/', study: null },
    '日商簿記3級': { next: '日商簿記2級', months: '半年程度', reason: '経理・財務の仕事を目指す人向け。3級の仕訳に慣れてから進むのが近道です。', guide: '/qualifications/', study: '/study/' },
    '日商簿記2級': { next: '日商簿記1級', months: '1年前後', reason: '企業会計をさらに深めたい人向け。時間と費用が大きくなるので、求人で求められる級を先に確認してください。', guide: '/qualifications/', study: null },
    'FP3級': { next: 'FP2級', months: '半年程度', reason: 'お金の知識を仕事に使いたい人向け。6分野をまんべんなく学ぶ進め方は3級と同じです。', guide: '/qualifications/', study: '/study/' },
    'FP2級': { next: 'FP1級', months: '1年前後', reason: 'FPを仕事の軸にしたい人向け。実務経験などの受験資格を先に確認してください。', guide: '/qualifications/', study: null },
    '宅地建物取引士': { next: '賃貸不動産経営管理士', months: '3〜4か月', reason: '不動産の仕事を広げたい人向け。年1回の宅建と違い、賃貸管理は毎年の計画が立てやすい資格です。', guide: '/qualifications/', study: '/study/' },
    'TOEIC L&R': { next: '目標スコアでの再受験（その後、英検準1級へ）', months: '3〜4か月', reason: '応募先が求めるスコアを先に決めてください。紙の公式認定証が必要かどうかも、提出先で確認します。目標スコアに達したら、英検準1級へ進むのも1手です。', guide: '/qualifications/', study: null },
    '実用英語技能検定2級': { next: '実用英語技能検定準1級', months: '半年程度', reason: '読む・聞くだけでなく、書く・話す力も伸ばしたい人向け。', guide: '/qualifications/', study: null },
    'MOS Excel Associate': { next: 'MOS Excel Expert', months: '3〜4か月', reason: '事務の仕事でExcelをよく使う人向け。関数やデータ管理を深めます。', guide: '/qualifications/', study: null },
    'MOS Excel Expert': { next: 'MOS Word / PowerPoint 365', months: '1〜2か月', reason: '文書や資料作成もまとめて身につけたい人向け。MOS Associateの認定につながります。', guide: '/qualifications/', study: null },
    '世界遺産検定3級': { next: '世界遺産検定2級', months: '半年程度', reason: '旅行・観光の仕事に興味がある人向け。日本の遺産に加えて世界の遺産を広げます。', guide: '/qualifications/', study: '/study/' },
    '危険物取扱者 乙種第4類': { next: '第二種電気工事士', months: '半年程度', reason: '現場の仕事を広げたい人向け。筆記と実技の両方に時間を使います。', guide: '/qualifications/', study: null },
    '登録販売者': { next: '介護職員初任者研修', months: '1〜2か月', reason: '店舗での仕事から、福祉の仕事へ広げたい人向け。勤務先で求められる研修を先に確認してください。', guide: '/qualifications/', study: null },
    '行政書士': { next: '社会保険労務士', months: '1年前後', reason: '法律の仕事を広げたい人向け。どちらも1年単位の計画になるので、目的を1つに絞ってください。', guide: '/qualifications/', study: null }
  };

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function stepFor(name) {
    var r = ROUTES[name];
    if (!r) {
      return { name: name, next: '資格ガイドで次の1手を確認', months: '—', reason: 'この資格の次の段階は、資格ガイドで公式情報と一緒に確認してください。', guide: '/qualifications/', study: null };
    }
    return { name: name, next: r.next, months: r.months, reason: r.reason, guide: r.guide, study: r.study };
  }

  function renderNextSteps(containerId, candidateNames) {
    var el = document.getElementById(containerId);
    if (!el) return false;
    var names = (candidateNames || []).filter(Boolean).slice(0, 3);
    if (!names.length) {
      el.innerHTML = '<p>診断結果が出ると、ここに次の1手が表示されます。</p>';
      return true;
    }
    var html = '<h3>次の1手</h3>'
      + '<p>候補に出た資格の、その先の進め方です。いきなり全部を始めるのではなく、1つに絞って進めてください。</p>';
    names.forEach(function (name, i) {
      var s = stepFor(name);
      html += '<div style="border:1px solid #ddd;border-radius:10px;padding:14px 16px;margin:12px 0">'
        + '<p style="margin:0 0 6px"><strong>候補' + (i + 1) + '：' + escapeHtml(s.name) + '</strong></p>'
        + '<p style="margin:0 0 6px">→ <strong>' + escapeHtml(s.next) + '</strong>（目安：' + escapeHtml(s.months) + '）</p>'
        + '<p style="margin:0 0 8px">' + escapeHtml(s.reason) + '</p>'
        + '<p style="margin:0;font-size:14px"><a href="' + escapeHtml(s.guide) + '">資格ガイドを見る</a>'
        + (s.study ? '　<a href="' + escapeHtml(s.study) + '">無料で5問試す</a>' : '')
        + '</p></div>';
    });
    html += '<div style="border:2px solid #0b5e6b;border-radius:10px;padding:14px 16px;margin:16px 0;background:#f2f7f7">'
      + '<p style="margin:0 0 6px"><strong>次に決めるのは、学び方です。</strong></p>'
      + '<p style="margin:0 0 8px">独学なら無料の5問から試せます。講座で学ぶなら、受験料だけじゃなく講座費込みの合計で比べるのが近道です。</p>'
      + '<p style="margin:0;font-size:14px"><a href="/cost-comparison.html">受験料と期間を比べる</a>　<a href="/plan.html">講座費込みの合計を計算する</a></p></div>';
    html += '<p style="font-size:14px"><a href="/university.html">大学生向けの学年別ルートを読む</a></p>';
    el.innerHTML = html;
    return true;
  }

  window.renderNextSteps = renderNextSteps;
  window.QUALIFICATION_ROUTES = ROUTES;
})();
