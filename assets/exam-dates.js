(() => {
  "use strict";

  // 試験日データは診断ロジックと分離して管理します。
  // 日付・申込期間・公式URLは必ず公式情報を確認して更新してください。
  window.EXAM_SCHEDULES = {
    "宅地建物取引士": {
      type: "pending",
      label: "次回の試験日程は公式サイトで確認",
      application: "次回の申込期間は公式サイトで確認",
      note: "2026年度試験（10月18日）は終了。次年度の実施公告を確認してください。",
      url: "https://www.retio.or.jp/exam/schedule/",
      verified: "2026-10-20"
    },
    "行政書士": {
      type: "pending",
      label: "2027年度の日程は未公表",
      application: "2026年度の申込受付・試験は終了",
      note: "試験は例年11月の第2日曜日に実施されますが、2027年度の日程は公式発表後に確認してください。",
      url: "https://www.gyosei-shiken.or.jp/doc/guide/guide.html",
      verified: "2026-11-13"
    },
    "日商簿記1級": {
      type: "fixed",
      next: "2027-06-13",
      label: "2027年6月13日（日）",
      application: "申込期間は受験地の商工会議所で確認",
      note: "第176回統一試験。申込期間・会場は受験地の商工会議所で確認してください。",
      url: "https://www.kentei.ne.jp/calendar_2027",
      verified: "2026-11-28"
    },
    "日商簿記2級": {
      type: "cbt",
      label: "ネット試験：会場ごとに随時",
      application: "インターネット申込は原則、受験日の3日前まで",
      note: "2026年11月9日〜18日はネット試験休止。統一試験は11月15日。",
      url: "https://www.kentei.ne.jp/33013",
      verified: "2026-10-05"
    },
    "日商簿記3級": {
      type: "cbt",
      label: "ネット試験：会場ごとに随時",
      application: "インターネット申込は原則、受験日の3日前まで",
      note: "2026年11月9日〜18日はネット試験休止。統一試験は11月15日。",
      url: "https://www.kentei.ne.jp/33013",
      verified: "2026-10-05"
    },
    "FP2級": {
      type: "cbt",
      label: "CBT：休止期間を除き実施",
      application: "空いているテストセンターの日時から選択",
      note: "実施期間・休止日と会場の空席は公式情報で確認してください。",
      url: "https://www.jafp.or.jp/exam/schedule/index.shtml",
      verified: "2026-10-28"
    },
    "FP3級": {
      type: "cbt",
      label: "CBT：休止期間を除き実施",
      application: "空いているテストセンターの日時から選択",
      note: "実施期間・休止日と会場の空席は公式情報で確認してください。",
      url: "https://www.jafp.or.jp/exam/schedule/index.shtml",
      verified: "2026-10-28"
    },
    "ITパスポート": {
      type: "cbt",
      label: "CBT：年間を通じて随時",
      application: "会場・日時を選んで申込み",
      note: "2026年12月28日以降に試験の休止を予定。受験予定日と会場の空席は公式で再確認してください。",
      url: "https://www.ipa.go.jp/shiken/mousikomi/cbt_ip.html",
      verified: "2026-10-22"
    },
    "情報セキュリティマネジメント": {
      type: "cbt",
      label: "CBT：年間を通じて随時",
      application: "会場・日時を選んで申込み",
      note: "2026年12月28日以降に休止予定。",
      url: "https://www.ipa.go.jp/shiken/2026/r08_fe-sg_exam.html",
      verified: "2026-10-05"
    },
    "基本情報技術者": {
      type: "cbt",
      label: "CBT：年間を通じて随時",
      application: "会場・日時を選んで申込み",
      note: "2026年12月28日以降に休止予定。",
      url: "https://www.ipa.go.jp/shiken/2026/r08_fe-sg_exam.html",
      verified: "2026-10-05"
    },
    "MOS Excel Associate": {
      type: "cbt",
      label: "随時試験：会場ごと（ほぼ毎日）",
      application: "会場へ直接申込み",
      note: "全国一斉試験は2026年11月8日、12月13日にも実施予定。",
      url: "https://mos.odyssey-com.co.jp/exam/",
      verified: "2026-10-05"
    },
    "MOS Excel Expert": {
      type: "cbt",
      label: "随時試験：会場ごと（ほぼ毎日）",
      application: "会場へ直接申込み",
      note: "全国一斉試験は2026年11月8日、12月13日にも実施予定。",
      url: "https://mos.odyssey-com.co.jp/exam/",
      verified: "2026-10-05"
    },
    "MOS Word 365": {
      type: "cbt",
      label: "随時試験：会場ごと（ほぼ毎日）",
      application: "会場へ直接申込み",
      note: "全国一斉試験は2026年11月8日、12月13日にも実施予定。",
      url: "https://mos.odyssey-com.co.jp/exam/",
      verified: "2026-10-05"
    },
    "MOS PowerPoint 365": {
      type: "cbt",
      label: "随時試験：会場ごと（ほぼ毎日）",
      application: "会場へ直接申込み",
      note: "全国一斉試験は2026年11月8日、12月13日にも実施予定。",
      url: "https://mos.odyssey-com.co.jp/exam/",
      verified: "2026-10-05"
    }
  };
})();
