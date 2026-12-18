export const tripStyles = `
  .trip-page { min-height: 100vh; padding: 40px 7% 70px; background: #f7f6fb; color: #29263d; }
  .trip-wrap { max-width: 1100px; margin: 0 auto; }
  .trip-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 18px; flex-wrap: wrap; }
  .trip-top a, .trip-btn { border: 1px solid #dedbea; background: #fff; color: #4d4585; padding: 10px 16px; border-radius: 10px; font-size: 14px; font-weight: 600; text-decoration: none; cursor: pointer; }
  .trip-btn.primary { background: #7166b5; border-color: #7166b5; color: #fff; }
  .trip-btn:disabled { opacity: .6; cursor: not-allowed; }
  .trip-actions { display: flex; gap: 10px; flex-wrap: wrap; }
  .trip-hero { background: linear-gradient(135deg, #3b2a5e, #6f449b); color: #fff; border-radius: 20px; padding: 30px; margin-bottom: 22px; }
  .trip-hero h1 { margin: 0 0 6px; font-size: clamp(26px, 5vw, 38px); }
  .trip-hero p { margin: 0; opacity: .85; }
  .trip-facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; margin-top: 22px; }
  .trip-facts div { background: rgba(255,255,255,.12); border-radius: 12px; padding: 12px 14px; }
  .trip-facts small { display: block; opacity: .75; font-size: 11px; letter-spacing: 1px; margin-bottom: 4px; }
  .trip-tabs { display: flex; gap: 8px; overflow-x: auto; margin-bottom: 18px; padding-bottom: 4px; scrollbar-width: none; }
  .trip-tabs button { flex: 0 0 auto; border: 1px solid #dedbea; background: #fff; border-radius: 999px; padding: 9px 18px; color: #625d75; font-weight: 600; cursor: pointer; }
  .trip-tabs button.active { background: #eeeafd; color: #5e53a1; border-color: #8176c8; }
  .trip-panel { background: #fff; border-radius: 18px; padding: 26px; box-shadow: 0 8px 30px rgba(40,35,75,.05); margin-bottom: 20px; }
  .trip-panel h2 { margin: 0 0 14px; font-size: 21px; }
  .trip-muted { color: #858195; font-size: 14px; line-height: 1.7; }
  .trip-map { margin-bottom: 20px; border-radius: 16px; overflow: hidden; border: 1px solid #e9e6f2; background: #fff; }
  .trip-map iframe { display: block; width: 100%; height: 320px; border: 0; }
  .trip-map a { display: block; padding: 10px 14px; font-size: 13px; color: #6258a8; font-weight: 600; text-decoration: none; }
  .trip-days { display: grid; gap: 16px; }
  .trip-day { border: 1px solid #e9e6f2; border-radius: 14px; padding: 20px; }
  .trip-day header { display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; margin-bottom: 8px; }
  .trip-day h3 { margin: 0; color: #6258a8; }
  .trip-day header span { color: #858195; font-size: 14px; }
  .trip-period { padding: 12px 0; border-top: 1px solid #eeeaf4; }
  .trip-period small { display: block; color: #8176c8; font-weight: 700; text-transform: uppercase; font-size: 12px; margin-bottom: 4px; }
  .trip-period p { margin: 4px 0; color: #77748a; font-size: 14px; line-height: 1.7; }
  .trip-period em { color: #6258a8; font-size: 13px; font-weight: 600; font-style: normal; }
  .trip-day footer { border-top: 1px solid #eeeaf4; padding-top: 10px; font-weight: 600; color: #6258a8; font-size: 14px; }
  .trip-tips ul { padding-left: 20px; color: #77748a; line-height: 1.8; }
  .trip-grid2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }
  .trip-form { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; }
  .trip-form input, .trip-form select { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 1px solid #dedbea; border-radius: 10px; font-size: 14px; background: #fff; }
  .trip-bar { height: 10px; border-radius: 6px; background: #eeeafd; overflow: hidden; margin: 10px 0 6px; }
  .trip-bar span { display: block; height: 100%; background: #7166b5; }
  .trip-bar.over span { background: #c0463f; }
  .trip-list { list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; }
  .trip-list li { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border: 1px solid #eeeaf4; border-radius: 10px; font-size: 14px; }
  .trip-list li span { flex: 1; min-width: 0; overflow-wrap: anywhere; }
  .trip-list li.done span { text-decoration: line-through; color: #a29fb2; }
  .trip-list button.x { border: none; background: none; color: #b33d3d; font-size: 18px; cursor: pointer; }
  .trip-cats { display: grid; gap: 6px; margin: 14px 0; font-size: 14px; }
  .trip-cats div { display: flex; justify-content: space-between; }
  .trip-weather { display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 10px; }
  .trip-weather div { background: #f7f6fb; border-radius: 12px; padding: 12px; text-align: center; font-size: 13px; }
  .trip-weather strong { display: block; font-size: 16px; margin: 4px 0; }
  .trip-info-list { display: grid; gap: 12px; margin: 0; }
  .trip-info-list dt { font-size: 12px; letter-spacing: 1px; color: #8176c8; font-weight: 700; text-transform: uppercase; }
  .trip-info-list dd { margin: 2px 0 0; }
  .trip-error { background: #fff0f0; color: #b33d3d; padding: 13px 16px; border-radius: 10px; margin-bottom: 16px; font-size: 14px; }
  .trip-share { background: #f7f6fb; border-radius: 12px; padding: 14px; margin-top: 14px; font-size: 14px; word-break: break-all; }
  @media print {
    .site-header, .trip-top, .trip-tabs, .trip-btn, .site-footer { display: none !important; }
    .trip-page { padding: 0; background: #fff; }
    .trip-panel { box-shadow: none; break-inside: avoid; }
    .trip-print-all { display: block !important; }
  }
`;

export default tripStyles;
