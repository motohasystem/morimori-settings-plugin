((PLUGIN_ID) => {
  'use strict';

  const BANNER_ID = 'mm-banner';
  const ALIGN = { 左: 'left', 中央: 'center', 右: 'right' };

  const color = (value, fallback) => (/^#[0-9a-f]{6}$/i.test(value || '') ? value : fallback);
  const px = (value, fallback, max) => {
    const n = value ? Number(value) : NaN;
    return `${Number.isFinite(n) && n >= 0 ? Math.min(n, max) : fallback}px`;
  };

  // 値が入っている項目を数える。ルール表 (mapping) は JSON なのでセル単位で数える
  const countFilled = (config) => {
    let count = Object.keys(config).filter((key) => key !== 'mapping' && config[key]).length;
    try {
      const rows = JSON.parse(config.mapping || '[]');
      count += rows.flatMap((row) => Object.values(row || {})).filter(Boolean).length;
    } catch (e) {
      console.warn('設定もりもりプラグイン: ルール表を読み取れませんでした', e);
    }
    return count;
  };

  const createBanner = (config) => {
    const count = countFilled(config);
    const banner = document.createElement('div');
    banner.id = BANNER_ID;
    Object.assign(banner.style, {
      boxSizing: 'border-box', margin: '8px 16px', padding: '14px 20px',
      border: '2px solid #b5b5b5', borderRadius: '8px',
      background: '#d9d9d9', color: '#555555', fontSize: '18px', textAlign: 'center',
    });
    if (count === 0) {
      banner.textContent = 'まだ何も設定されていません';
      return banner;
    }

    Object.assign(banner.style, {
      padding: `${px(config.banner_padding, 14, 60)} 20px`,
      borderColor: color(config.banner_border, '#b85a10'),
      borderRadius: px(config.banner_radius, 8, 60),
      background: color(config.banner_bg, '#f0822a'),
      color: color(config.banner_fg, '#ffffff'),
      fontSize: px(config.banner_font_size, 18, 60),
      fontWeight: config.banner_bold === 'true' ? 'bold' : 'normal',
      textAlign: ALIGN[config.banner_align] || 'center',
      boxShadow: config.banner_shadow === 'true' ? '0 3px 8px rgba(0, 0, 0, 0.25)' : 'none',
    });
    const main = [config.banner_icon, config.banner_text, `設定済み ${count}項目`].filter(Boolean).join('　');
    banner.append(main);
    if (config.banner_sub) {
      const sub = document.createElement('div');
      sub.textContent = config.banner_sub;
      Object.assign(sub.style, { marginTop: '4px', fontSize: '0.7em', fontWeight: 'normal' });
      banner.append(sub);
    }
    return banner;
  };

  kintone.events.on('app.record.index.show', (event) => {
    const header = kintone.app.getHeaderSpaceElement();
    if (!header) return event;
    // 一覧の切り替えやページ送りでもイベントが起きるので、前の帯を外してから付け直す
    const old = document.getElementById(BANNER_ID);
    if (old) old.remove();
    header.append(createBanner(kintone.plugin.app.getConfig(PLUGIN_ID) || {}));
    return event;
  });
})(kintone.$PLUGIN_ID);
