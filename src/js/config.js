((PLUGIN_ID) => {
  'use strict';

  // 項目の定義: [キー, ラベル, 種類, デモ用の値, 選択肢（select のみ）]
  // 種類: text / number / color / check / select / area
  // 保存する値はすべて文字列。チェックボックスは 'true' か ''。
  const SECTIONS = [
    ['帯の表示', [
      ['banner_text', '帯の文言', 'text', '受注管理アプリ：設定もりもりで稼働中'],
      ['banner_sub', '帯の補足文', 'text', '困ったら社内ヘルプデスクへ'],
      ['banner_icon', '先頭のアイコン（絵文字）', 'text', '🍚'],
      ['banner_bg', '背景色', 'color', '#f0822a'],
      ['banner_fg', '文字色', 'color', '#ffffff'],
      ['banner_border', '枠線の色', 'color', '#b85a10'],
      ['banner_font_size', '文字の大きさ（px）', 'number', '18'],
      ['banner_padding', '内側の余白（px）', 'number', '14'],
      ['banner_radius', '角の丸み（px）', 'number', '8'],
      ['banner_align', '文字の位置', 'select', '中央', ['左', '中央', '右']],
      ['banner_bold', '太字にする', 'check', 'true'],
      ['banner_shadow', '影を付ける', 'check', 'true'],
    ]],
    ['基本設定', [
      ['basic_name', '設定名', 'text', '2026年度 標準設定'],
      ['basic_owner', '管理部署', 'text', '業務改善チーム'],
      ['basic_env', '利用環境', 'select', '本番', ['検証', '研修', '本番']],
      ['basic_start', '適用開始日', 'text', '2026-04-01'],
      ['basic_end', '適用終了日', 'text', '2027-03-31'],
      ['basic_fiscal', '年度の開始月', 'number', '4'],
      ['basic_prefix', '管理番号の接頭辞', 'text', 'ORD-'],
      ['basic_digits', '管理番号の桁数', 'number', '6'],
      ['basic_lang', '表示言語', 'select', '日本語', ['日本語', '英語', '中国語']],
      ['basic_autosave', '自動保存を使う', 'check', 'true'],
      ['basic_log', '操作ログを残す', 'check', 'true'],
      ['basic_memo', '管理メモ', 'area', '年度替わりに見直すこと。\n変更時は業務改善チームへ連絡。'],
    ]],
    ['通知', [
      ['notice_to', '通知先', 'text', 'order@example.com'],
      ['notice_cc', '通知先（CC）', 'text', 'manager@example.com'],
      ['notice_from', '差出人名', 'text', '受注管理システム'],
      ['notice_subject', '件名', 'text', '【受注】新しい注文が入りました'],
      ['notice_body', '本文', 'area', 'お疲れさまです。\n新しい注文が登録されました。\n内容をご確認ください。'],
      ['notice_sign', '署名', 'area', '受注管理システム\n（このメールは自動送信です）'],
      ['notice_timing', '通知のタイミング', 'select', '即時', ['即時', '1時間ごと', '1日1回']],
      ['notice_time', '定時通知の時刻', 'text', '09:00'],
      ['notice_retry', '再送回数', 'number', '3'],
      ['notice_interval', '再送間隔（分）', 'number', '15'],
      ['notice_holiday', '休日も通知する', 'check', 'true'],
      ['notice_attach', '添付ファイルを付ける', 'check', 'true'],
    ]],
    ['一覧画面', [
      ['list_rows', '1ページの件数', 'number', '50'],
      ['list_sort', '並べ替えの項目', 'text', '受注日'],
      ['list_order', '並び順', 'select', '降順', ['昇順', '降順']],
      ['list_hot_color', '期限切れの行の色', 'color', '#fde2e0'],
      ['list_warn_color', '期限間近の行の色', 'color', '#fff4cc'],
      ['list_done_color', '完了した行の色', 'color', '#e3f4e6'],
      ['list_warn_days', '期限間近とみなす日数', 'number', '3'],
      ['list_fix_cols', '固定する列数', 'number', '2'],
      ['list_empty', '0件のときの文言', 'text', '該当する受注はありません'],
      ['list_total', '合計行を表示する', 'check', 'true'],
      ['list_stripe', '縞模様にする', 'check', 'true'],
      ['list_search', '検索ボックスを出す', 'check', 'true'],
    ]],
    ['詳細・編集画面', [
      ['edit_tab1', 'タブ1の名前', 'text', '受注情報'],
      ['edit_tab2', 'タブ2の名前', 'text', '配送情報'],
      ['edit_tab3', 'タブ3の名前', 'text', '請求情報'],
      ['edit_tab_color', '選択中のタブの色', 'color', '#2f7fc1'],
      ['edit_required_color', '必須項目の色', 'color', '#ffecec'],
      ['edit_readonly', '編集させない項目', 'text', '受注番号,合計金額'],
      ['edit_hidden', '隠す項目', 'text', '内部メモ,連携ID'],
      ['edit_guide', '入力の案内文', 'area', '赤い項目は必ず入力してください。\n不明な点は空欄のまま保存できます。'],
      ['edit_width', '入力欄の幅（px）', 'number', '320'],
      ['edit_confirm', '保存前に確認する', 'check', 'true'],
      ['edit_zip', '郵便番号から住所を補完する', 'check', 'true'],
      ['edit_kana', 'フリガナを自動入力する', 'check', 'true'],
    ]],
    ['金額計算', [
      ['calc_tax', '消費税率（%）', 'number', '10'],
      ['calc_tax_low', '軽減税率（%）', 'number', '8'],
      ['calc_round', '端数処理', 'select', '切り捨て', ['切り捨て', '四捨五入', '切り上げ']],
      ['calc_unit', '通貨の単位', 'text', '円'],
      ['calc_price', '単価の項目', 'text', '単価'],
      ['calc_qty', '数量の項目', 'text', '数量'],
      ['calc_sum', '合計の項目', 'text', '合計金額'],
      ['calc_discount', '標準の値引き率（%）', 'number', '5'],
      ['calc_limit', '値引きの上限（円）', 'number', '50000'],
      ['calc_shipping', '標準の送料（円）', 'number', '800'],
      ['calc_free', '送料無料になる金額（円）', 'number', '30000'],
      ['calc_inclusive', '税込みで表示する', 'check', 'true'],
    ]],
    ['帳票・CSV出力', [
      ['out_title', '帳票の表題', 'text', '御注文書'],
      ['out_company', '発行元の会社名', 'text', '株式会社あおぞら商事'],
      ['out_address', '発行元の住所', 'area', '〒000-0000\n架空県見本市例町1-2-3'],
      ['out_paper', '用紙サイズ', 'select', 'A4', ['A4', 'A5', 'B5']],
      ['out_direction', '用紙の向き', 'select', '縦', ['縦', '横']],
      ['out_margin', '余白（mm）', 'number', '15'],
      ['out_filename', 'ファイル名', 'text', '注文書_{受注番号}'],
      ['out_encoding', 'CSVの文字コード', 'select', 'UTF-8', ['UTF-8', 'Shift_JIS']],
      ['out_delimiter', 'CSVの区切り文字', 'select', 'カンマ', ['カンマ', 'タブ', 'セミコロン']],
      ['out_header', '見出し行を付ける', 'check', 'true'],
      ['out_logo', 'ロゴを印字する', 'check', 'true'],
      ['out_stamp', '印影を印字する', 'check', 'true'],
    ]],
    ['承認・権限', [
      ['auth_first', '一次承認者の役職', 'text', '課長'],
      ['auth_second', '二次承認者の役職', 'text', '部長'],
      ['auth_final', '最終承認者の役職', 'text', '本部長'],
      ['auth_amount1', '二次承認が必要な金額（円）', 'number', '100000'],
      ['auth_amount2', '最終承認が必要な金額（円）', 'number', '1000000'],
      ['auth_days', '承認の期限（日）', 'number', '5'],
      ['auth_remind', '催促を始める日数', 'number', '2'],
      ['auth_export', '書き出しできるグループ', 'text', '受注管理者'],
      ['auth_delete', '削除できるグループ', 'text', 'システム管理者'],
      ['auth_reject', '差し戻し時の文言', 'area', '内容を確認のうえ、\n修正して再申請してください。'],
      ['auth_proxy', '代理承認を許可する', 'check', 'true'],
      ['auth_skip', '不在時は次の承認者へ回す', 'check', 'true'],
    ]],
  ];

  const MAPPING_TITLE = '項目の対応ルール';
  const MAPPING_ROWS = 15;
  // [キー, 見出し]
  const MAPPING_COLS = [['from', 'コピー元の項目'], ['to', 'コピー先の項目'], ['rule', '変換ルール']];
  const MAPPING_DEMO = [
    ['会社名', '取引先名', '前後の空白を除く'],
    ['部署名', '取引先部署', 'そのまま'],
    ['担当者名', '取引先担当者', '末尾に「様」を付ける'],
    ['郵便番号', '送付先郵便番号', 'ハイフンを付ける'],
    ['住所', '送付先住所', '全角にそろえる'],
    ['電話番号', '送付先電話番号', '半角にそろえる'],
    ['メール', '連絡先メール', '小文字にそろえる'],
    ['品目コード', '商品コード', '接頭辞を外す'],
    ['品名', '商品名', 'そのまま'],
    ['数量', '受注数', '整数に丸める'],
    ['単価', '受注単価', '税抜きに直す'],
    ['希望納期', '納品予定日', '翌営業日にずらす'],
    ['支払条件', '請求区分', '対応表で置き換える'],
    ['担当エリア', '営業所', '都道府県から決める'],
    ['備考', '申し送り', '改行を残す'],
  ];

  const ITEMS = SECTIONS.flatMap(([, items]) => items);
  const TOTAL = ITEMS.length + MAPPING_ROWS * MAPPING_COLS.length;
  const COLOR = /^#[0-9a-f]{6}$/i;

  const $ = (id) => document.getElementById(id);
  const inputs = new Map(); // キー -> 入力要素
  const cells = []; // cells[行][列] = 入力要素

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const getValue = (input) => {
    if (input.type === 'checkbox') return input.checked ? 'true' : '';
    return input.value.trim();
  };

  const setValue = (input, value) => {
    if (input.type === 'checkbox') input.checked = value === 'true';
    else input.value = value;
  };

  const buildInput = (key, type, options) => {
    if (type === 'area') return el('textarea');
    if (type === 'select') {
      const select = el('select');
      ['', ...options].forEach((value) => {
        const option = el('option', '', value || '（未選択）');
        option.value = value;
        select.append(option);
      });
      return select;
    }
    const input = el('input');
    input.type = { number: 'number', check: 'checkbox' }[type] || 'text';
    if (type === 'number') input.min = '0';
    if (type === 'color') input.placeholder = '#rrggbb';
    return input;
  };

  const buildField = ([key, label, type, , options]) => {
    const field = el('div', 'mm-field');
    const input = buildInput(key, type, options);
    input.id = `mm-${key}`;
    input.name = key;
    inputs.set(key, input);

    const labelNode = el('label', 'mm-label', label);
    labelNode.htmlFor = input.id;
    if (type === 'check') {
      const wrap = el('div', 'mm-check');
      wrap.append(input, labelNode);
      field.append(wrap);
    } else if (type === 'color') {
      const wrap = el('div', 'mm-color');
      wrap.append(input, el('span', 'mm-swatch'));
      field.append(labelNode, wrap);
    } else {
      field.append(labelNode, input);
    }
    return field;
  };

  const buildMapping = () => {
    const table = el('table', 'mm-table');
    const head = el('tr');
    head.append(el('th', 'mm-no', 'No'), ...MAPPING_COLS.map(([, label]) => el('th', '', label)));
    table.append(head);
    for (let r = 0; r < MAPPING_ROWS; r++) {
      const tr = el('tr');
      tr.append(el('td', 'mm-no', String(r + 1)));
      cells.push(MAPPING_COLS.map(([key, label]) => {
        const input = el('input');
        input.type = 'text';
        input.name = `mapping_${r + 1}_${key}`;
        input.setAttribute('aria-label', `${r + 1}行目 ${label}`);
        const td = el('td');
        td.append(input);
        tr.append(td);
        return input;
      }));
      table.append(tr);
    }
    return table;
  };

  const build = () => {
    const root = $('mm-sections');
    const addSection = (title, body) => {
      const section = el('section', 'mm-section');
      section.append(el('h3', '', `${root.children.length + 1}. ${title}`), body);
      root.append(section);
    };
    SECTIONS.forEach(([title, items]) => {
      const grid = el('div', 'mm-grid');
      grid.append(...items.map(buildField));
      addSection(title, grid);
    });
    addSection(MAPPING_TITLE, buildMapping());
  };

  const refresh = () => {
    const all = [...inputs.values(), ...cells.flat()];
    $('mm-total').textContent = String(TOTAL);
    $('mm-filled').textContent = String(all.filter((input) => getValue(input) !== '').length);
    ITEMS.filter(([, , type]) => type === 'color').forEach(([key]) => {
      const input = inputs.get(key);
      const value = getValue(input);
      input.nextElementSibling.style.background = COLOR.test(value) ? value : 'transparent';
    });
  };

  const parseMapping = (json) => {
    try {
      const rows = JSON.parse(json || '[]');
      return Array.isArray(rows) ? rows : [];
    } catch (e) {
      return [];
    }
  };

  const load = (config) => {
    inputs.forEach((input, key) => setValue(input, config[key] || ''));
    const rows = parseMapping(config.mapping);
    cells.forEach((row, r) => row.forEach((input, c) => {
      setValue(input, String((rows[r] && rows[r][MAPPING_COLS[c][0]]) || ''));
    }));
    refresh();
  };

  const collect = () => {
    const config = {};
    inputs.forEach((input, key) => { config[key] = getValue(input); });
    config.mapping = JSON.stringify(cells.map((row) => Object.fromEntries(
      row.map((input, c) => [MAPPING_COLS[c][0], getValue(input)])
    )));
    return config;
  };

  const demoConfig = () => ({
    ...Object.fromEntries(ITEMS.map(([key, , , demo]) => [key, demo])),
    mapping: JSON.stringify(MAPPING_DEMO.map((row) => Object.fromEntries(
      row.map((value, c) => [MAPPING_COLS[c][0], value])
    ))),
  });

  const validate = () => {
    for (const [key, label, type] of ITEMS) {
      const input = inputs.get(key);
      const value = getValue(input);
      const badColor = type === 'color' && value !== '' && !COLOR.test(value);
      const badNumber = type === 'number' && (input.validity.badInput || Number(value) < 0);
      if (badColor || badNumber) {
        input.focus();
        return `「${label}」は${badColor ? ' #rrggbb の形' : '0以上の数値'}で入力してください。`;
      }
    }
    return '';
  };

  build();
  load(kintone.plugin.app.getConfig(PLUGIN_ID) || {});

  $('mm-form').addEventListener('input', refresh);
  $('mm-form').addEventListener('change', refresh);
  $('mm-fill').addEventListener('click', () => load(demoConfig()));
  $('mm-clear').addEventListener('click', () => load({}));
  $('mm-cancel').addEventListener('click', () => window.history.back());
  $('mm-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const message = validate();
    $('mm-error').textContent = message;
    // コールバックを渡さないと、保存後に Kintone がプラグイン一覧へ戻してくれる
    if (!message) kintone.plugin.app.setConfig(collect());
  });
})(kintone.$PLUGIN_ID);
