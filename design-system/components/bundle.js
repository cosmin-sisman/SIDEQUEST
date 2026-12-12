/* @ds-bundle: {"format":4,"namespace":"Sidequest","components":[{"name":"Logo"},{"name":"Icon"},{"name":"Button"},{"name":"Chip"},{"name":"Density"},{"name":"Avatar"},{"name":"Points"},{"name":"QuestCard"},{"name":"NextSetCard"},{"name":"ChainProgress"},{"name":"StatCard"},{"name":"TabItem"},{"name":"TabBar"},{"name":"StatusBar"}]} */
/* SIDEQUEST components as plain React (no JSX, no imports). They only put the classes of bundle.css
   on the right elements, so the same markup works without React. */
(function () {
  var React = window.React;
  if (!React) { window.Sidequest = {}; return; }
  var h = React.createElement;
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }

  /* icons:start (generated from icons.json by build.mjs: edit that file, not this block) */
  var ICONS = {
    "zap": ["M13 2L3 14H12L11 22L21 10H12L13 2Z"],
    "map": ["M9 3L3 6V21L9 18L15 21L21 18V3L15 6L9 3Z","M9 3V18M15 6V21"],
    "calendar": ["M5 4H19C20.1046 4 21 4.89543 21 6V20C21 21.1046 20.1046 22 19 22H5C3.89543 22 3 21.1046 3 20V6C3 4.89543 3.89543 4 5 4Z","M16 2V6M8 2V6M3 10H21"],
    "users": ["M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15H6C4.93913 15 3.92172 15.4214 3.17157 16.1716C2.42143 16.9217 2 17.9391 2 19V21","M13 7C13 9.20914 11.2091 11 9 11C6.79086 11 5 9.20914 5 7C5 4.79086 6.79086 3 9 3C11.2091 3 13 4.79086 13 7Z","M22 21V19C21.9993 18.1137 21.7044 17.2528 21.1614 16.5523C20.6184 15.8519 19.8581 15.3516 19 15.13M16 3.13C16.8604 3.3503 17.623 3.8507 18.1676 4.55231C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89317 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88"],
    "gift": ["M4 8H20C20.5523 8 21 8.44772 21 9V11C21 11.5523 20.5523 12 20 12H4C3.44772 12 3 11.5523 3 11V9C3 8.44772 3.44772 8 4 8Z","M12 8V21M19 12V19C19 19.5304 18.7893 20.0391 18.4142 20.4142C18.0391 20.7893 17.5304 21 17 21H7C6.46957 21 5.96086 20.7893 5.58579 20.4142C5.21071 20.0391 5 19.5304 5 19V12","M7.5 8C6.83696 8 6.20107 7.73661 5.73223 7.26777C5.26339 6.79893 5 6.16304 5 5.5C5 4.83696 5.26339 4.20107 5.73223 3.73223C6.20107 3.26339 6.83696 3 7.5 3C10 3 12 8 12 8C12 8 14 3 16.5 3C17.163 3 17.7989 3.26339 18.2678 3.73223C18.7366 4.20107 19 4.83696 19 5.5C19 6.16304 18.7366 6.79893 18.2678 7.26777C17.7989 7.73661 17.163 8 16.5 8"],
    "clock": ["M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z","M12 6V12L16 14"],
    "walk": ["M3 11L22 2L13 21L11 13L3 11Z"],
    "music": ["M9 18V5L21 3V16","M9 18C9 19.6569 7.65685 21 6 21C4.34315 21 3 19.6569 3 18C3 16.3431 4.34315 15 6 15C7.65685 15 9 16.3431 9 18Z","M21 16C21 17.6569 19.6569 19 18 19C16.3431 19 15 17.6569 15 16C15 14.3431 16.3431 13 18 13C19.6569 13 21 14.3431 21 16Z"],
    "check": ["M20 6L9 17L4 12"],
    "pause": ["M7 4H9C9.55228 4 10 4.44772 10 5V19C10 19.5523 9.55228 20 9 20H7C6.44772 20 6 19.5523 6 19V5C6 4.44772 6.44772 4 7 4Z","M15 4H17C17.5523 4 18 4.44772 18 5V19C18 19.5523 17.5523 20 17 20H15C14.4477 20 14 19.5523 14 19V5C14 4.44772 14.4477 4 15 4Z"],
    "qr": ["M4 3H9C9.55228 3 10 3.44772 10 4V9C10 9.55228 9.55228 10 9 10H4C3.44772 10 3 9.55228 3 9V4C3 3.44772 3.44772 3 4 3Z","M15 3H20C20.5523 3 21 3.44772 21 4V9C21 9.55228 20.5523 10 20 10H15C14.4477 10 14 9.55228 14 9V4C14 3.44772 14.4477 3 15 3Z","M4 14H9C9.55228 14 10 14.4477 10 15V20C10 20.5523 9.55228 21 9 21H4C3.44772 21 3 20.5523 3 20V15C3 14.4477 3.44772 14 4 14Z","M14 20H16M20 14V16M14 14H17V17H14V14ZM18 18H21V21H18V18Z"],
    "bag": ["M6 2L3 6V20C3 20.5304 3.21071 21.0391 3.58579 21.4142C3.96086 21.7893 4.46957 22 5 22H19C19.5304 22 20.0391 21.7893 20.4142 21.4142C20.7893 21.0391 21 20.5304 21 20V6L18 2H6Z","M3 6H21M16 10C16 11.0609 15.5786 12.0783 14.8284 12.8284C14.0783 13.5786 13.0609 14 12 14C10.9391 14 9.92172 13.5786 9.17157 12.8284C8.42143 12.0783 8 11.0609 8 10"],
    "camera": ["M14.5 4H9.5L7 7H4C3.46957 7 2.96086 7.21071 2.58579 7.58579C2.21071 7.96086 2 8.46957 2 9V18C2 18.5304 2.21071 19.0391 2.58579 19.4142C2.96086 19.7893 3.46957 20 4 20H20C20.5304 20 21.0391 19.7893 21.4142 19.4142C21.7893 19.0391 22 18.5304 22 18V9C22 8.46957 21.7893 7.96086 21.4142 7.58579C21.0391 7.21071 20.5304 7 20 7H17L14.5 4Z","M15 13C15 14.6569 13.6569 16 12 16C10.3431 16 9 14.6569 9 13C9 11.3431 10.3431 10 12 10C13.6569 10 15 11.3431 15 13Z"],
    "mic": ["M12 2C13.6569 2 15 3.34315 15 5V11C15 12.6569 13.6569 14 12 14C10.3431 14 9 12.6569 9 11V5C9 3.34315 10.3431 2 12 2Z","M19 10V11C19 12.8565 18.2625 14.637 16.9497 15.9497C15.637 17.2625 13.8565 18 12 18M12 18C10.1435 18 8.36301 17.2625 7.05025 15.9497C5.7375 14.637 5 12.8565 5 11V10M12 18V22"],
    "sparkle": ["M12 3L14.1 9.9L21 12L14.1 14.1L12 21L9.9 14.1L3 12L9.9 9.9L12 3Z"],
    "arrow": ["M5 12H19M12 19L19 12L12 5"],
    "trend": ["M22 7L13.5 15.5L8.5 10.5L2 17","M16 7H22V13"],
    "alert": ["M12 9V13M12 17H12.01","M10.3 3.9L1.80002 18C1.62578 18.3017 1.53337 18.6437 1.53194 18.9921C1.53051 19.3404 1.62011 19.6832 1.79188 19.9863C1.96364 20.2894 2.2116 20.5424 2.51121 20.7202C2.81081 20.898 3.15167 20.9944 3.50002 21H20.5C20.8484 20.9944 21.1892 20.898 21.4888 20.7202C21.7884 20.5424 22.0364 20.2894 22.2082 19.9863C22.3799 19.6832 22.4695 19.3404 22.4681 18.9921C22.4667 18.6437 22.3743 18.3017 22.2 18L13.7 3.9C13.5207 3.61058 13.2704 3.37174 12.9729 3.20612C12.6754 3.0405 12.3405 2.95357 12 2.95357C11.6595 2.95357 11.3247 3.0405 11.0272 3.20612C10.7297 3.37174 10.4794 3.61058 10.3 3.9Z"],
    "lock": ["M6 11H18C19.1046 11 20 11.8954 20 13V19C20 20.1046 19.1046 21 18 21H6C4.89543 21 4 20.1046 4 19V13C4 11.8954 4.89543 11 6 11Z","M8 11V7C8 5.93913 8.42143 4.92172 9.17157 4.17157C9.92172 3.42143 10.9391 3 12 3C13.0609 3 14.0783 3.42143 14.8284 4.17157C15.5786 4.92172 16 5.93913 16 7V11"],
    "shuffle": ["M21 8V3H16M21 3L4 20M16 21H21V16M21 21L15 15M4 4L9 9"],
    "grid": ["M4 3H9C9.55228 3 10 3.44772 10 4V9C10 9.55228 9.55228 10 9 10H4C3.44772 10 3 9.55228 3 9V4C3 3.44772 3.44772 3 4 3Z","M15 3H20C20.5523 3 21 3.44772 21 4V9C21 9.55228 20.5523 10 20 10H15C14.4477 10 14 9.55228 14 9V4C14 3.44772 14.4477 3 15 3Z","M15 14H20C20.5523 14 21 14.4477 21 15V20C21 20.5523 20.5523 21 20 21H15C14.4477 21 14 20.5523 14 20V15C14 14.4477 14.4477 14 15 14Z","M4 14H9C9.55228 14 10 14.4477 10 15V20C10 20.5523 9.55228 21 9 21H4C3.44772 21 3 20.5523 3 20V15C3 14.4477 3.44772 14 4 14Z"],
    "tent": ["M3.5 21L14 3","M20.5 21L10 3","M15.5 21L12 15L8.5 21","M2 21H22"],
    "plug": ["M12 22V17","M9 8V2","M15 8V2","M18 8V13C18 14.0609 17.5786 15.0783 16.8284 15.8284C16.0783 16.5786 15.0609 17 14 17H10C8.93913 17 7.92172 16.5786 7.17157 15.8284C6.42143 15.0783 6 14.0609 6 13V8H18Z"],
    "settings": ["M4 21V14","M4 10V3","M12 21V12","M12 8V3","M20 21V16","M20 12V3","M1 14H7","M9 8H15","M17 16H23"],
    "bell": ["M6 8C6 6.4087 6.63214 4.88258 7.75736 3.75736C8.88258 2.63214 10.4087 2 12 2C13.5913 2 15.1174 2.63214 16.2426 3.75736C17.3679 4.88258 18 6.4087 18 8C18 15 21 17 21 17H3C3 17 6 15 6 8Z","M10.3 21C10.4674 21.3044 10.7135 21.5583 11.0125 21.7352C11.3115 21.912 11.6526 22.0053 12 22.0053C12.3474 22.0053 12.6885 21.912 12.9875 21.7352C13.2866 21.5583 13.5326 21.3044 13.7 21"],
    "shield": ["M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z","M9 12L11 14L15 10"],
    "search": ["M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z","M21 21L16.7 16.7"],
    "mail": ["M4 4H20C21.1046 4 22 4.89543 22 6V18C22 19.1046 21.1046 20 20 20H4C2.89543 20 2 19.1046 2 18V6C2 4.89543 2.89543 4 4 4Z","M22 7L12 13L2 7"],
    "message": ["M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z"],
    "plus": ["M12 5V19","M5 12H19"],
    "filter": ["M22 3H2L10 12.46V19L14 21V12.46L22 3Z"],
    "chevron": ["M6 9L12 15L18 9"],
    "more": ["M13 12C13 12.5523 12.5523 13 12 13C11.4477 13 11 12.5523 11 12C11 11.4477 11.4477 11 12 11C12.5523 11 13 11.4477 13 12Z","M20 12C20 12.5523 19.5523 13 19 13C18.4477 13 18 12.5523 18 12C18 11.4477 18.4477 11 19 11C19.5523 11 20 11.4477 20 12Z","M6 12C6 12.5523 5.55228 13 5 13C4.44772 13 4 12.5523 4 12C4 11.4477 4.44772 11 5 11C5.55228 11 6 11.4477 6 12Z"],
    "eye": ["M2 12C2 12 5 5 12 5C19 5 22 12 22 12C22 12 19 19 12 19C5 19 2 12 2 12Z","M15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12Z"],
    "key": ["M13 15.5C13 18.5376 10.5376 21 7.5 21C4.46243 21 2 18.5376 2 15.5C2 12.4624 4.46243 10 7.5 10C10.5376 10 13 12.4624 13 15.5Z","M21 2L11.4 11.6","M15.5 7.5L18.5 10.5L22 7L19 4"],
    "globe": ["M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z","M2 12H22","M12 2C14.5013 4.73835 15.9228 8.29203 16 12C15.9228 15.708 14.5013 19.2616 12 22C9.49872 19.2616 8.07725 15.708 8 12C8.07725 8.29203 9.49872 4.73835 12 2Z"],
    "list": ["M8 6H21","M8 12H21","M8 18H21","M3 6H3.01","M3 12H3.01","M3 18H3.01"],
    "download": ["M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15","M7 10L12 15L17 10","M12 15V3"],
    "edit": ["M12 20H21","M16.5 3.5C16.8978 3.10217 17.4374 2.87868 18 2.87868C18.5626 2.87868 19.1022 3.10217 19.5 3.5C19.8978 3.89782 20.1213 4.43739 20.1213 5C20.1213 5.56261 19.8978 6.10217 19.5 6.5L7 19L3 20L4 16L16.5 3.5Z"],
    "user-plus": ["M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15H6C4.93913 15 3.92172 15.4214 3.17157 16.1716C2.42143 16.9217 2 17.9391 2 19V21","M13 7C13 9.20914 11.2091 11 9 11C6.79086 11 5 9.20914 5 7C5 4.79086 6.79086 3 9 3C11.2091 3 13 4.79086 13 7Z","M19 8V14","M22 11H16"],
    "link": ["M10 13C10.4295 13.5741 10.9774 14.0492 11.6066 14.3929C12.2357 14.7367 12.9315 14.9411 13.6467 14.9923C14.3618 15.0436 15.0796 14.9404 15.7513 14.6898C16.4231 14.4392 17.0331 14.0471 17.54 13.54L20.54 10.54C21.4508 9.59699 21.9548 8.33398 21.9434 7.023C21.932 5.71201 21.4061 4.45795 20.4791 3.53091C19.5521 2.60387 18.298 2.07803 16.987 2.06663C15.676 2.05524 14.413 2.55921 13.47 3.47L11.75 5.18","M14 11C13.5705 10.4259 13.0226 9.95081 12.3935 9.60706C11.7643 9.2633 11.0685 9.05888 10.3534 9.00766C9.63821 8.95645 8.92041 9.05963 8.24866 9.31021C7.5769 9.5608 6.96689 9.95293 6.46 10.46L3.46 13.46C2.54921 14.403 2.04524 15.666 2.05663 16.977C2.06802 18.288 2.59387 19.542 3.52091 20.4691C4.44795 21.3961 5.70201 21.922 7.013 21.9334C8.32398 21.9448 9.58699 21.4408 10.53 20.53L12.24 18.82"],
    "x": ["M18 6L6 18","M6 6L18 18"],
    "refresh": ["M21 12C21.0019 14.061 20.2963 16.0603 19.0012 17.6636C17.7061 19.2669 15.8999 20.3771 13.8845 20.8087C11.8692 21.2403 9.76673 20.967 7.92863 20.0347C6.09052 19.1023 4.62812 17.5673 3.78584 15.6862C2.94357 13.8051 2.77244 11.6919 3.30108 9.69981C3.82972 7.7077 5.02608 5.9574 6.69022 4.74142C8.35435 3.52545 10.3854 2.9175 12.444 3.01916C14.5025 3.12083 16.4638 3.92597 18 5.3L21 8","M21 3V8H16"],
    "send": ["M22 2L15 22L11 13L2 9L22 2Z","M22 2L11 13"]
  };
  /* icons:end */

  function Icon(p) {
    var paths = ICONS[p.name];
    if (!paths) return null;
    var size = p.size || 24;
    return h('svg', {
      className: cx('sq-icon', p.className), width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
      stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round',
      role: p.label ? 'img' : undefined, 'aria-label': p.label, 'aria-hidden': p.label ? undefined : true
    }, paths.map(function (d, i) { return h('path', { key: i, d: d }); }));
  }

  function Logo(p) {
    return h('span', { className: cx('sq-logo', p.surface === 'paper' && 'sq-logo--paper', p.className), role: 'img', 'aria-label': 'sidequest' },
      h('svg', { className: 'sq-logo__mark', width: 30, height: 30, viewBox: '0 0 30 30', 'aria-hidden': true },
        h('rect', { className: 'sq-logo__tile', width: 30, height: 30, rx: 9 }),
        h('path', { className: 'sq-logo__glyph', d: 'M15 7.125L16.95 13.05L22.875 15L16.95 16.95L15 22.875L13.05 16.95L7.125 15L13.05 13.05L15 7.125Z' })),
      p.markOnly ? null : h('span', { className: 'sq-logo__word', 'aria-hidden': true },
        h('span', { className: 'sq-logo__side' }, 'side'), h('span', { className: 'sq-logo__quest' }, 'quest')));
  }

  function Button(p) {
    var Tag = p.href ? 'a' : 'button';
    return h(Tag, {
      className: cx('sq-btn', 'sq-btn--' + (p.kind || 'primary'), p.block && 'sq-btn--block', p.className),
      href: p.href, onClick: p.onClick,
      type: Tag === 'button' ? (p.type || 'button') : undefined,
      disabled: Tag === 'button' ? p.disabled : undefined
    }, p.children, p.icon === false ? null : h(Icon, { name: p.icon || 'arrow', size: 18 }));
  }

  var CHIP_ICON = { selected: 'check', reason: 'sparkle', boost: 'zap' };
  function Chip(p) {
    var kind = p.kind || 'default';
    var icon = p.icon === false ? null : (p.icon || CHIP_ICON[kind]);
    var toggles = p.onClick && (kind === 'default' || kind === 'selected');
    return h(p.onClick ? 'button' : 'span', {
      className: cx('sq-chip', 'sq-chip--' + kind, p.className), onClick: p.onClick,
      type: p.onClick ? 'button' : undefined, 'aria-pressed': toggles ? kind === 'selected' : undefined
    }, icon ? h(Icon, { name: icon, size: 13 }) : null, p.children);
  }

  var DENSITY_LABEL = { free: 'Free', busy: 'Busy', full: 'Full' };
  function Density(p) {
    var state = p.state || 'free';
    var text = p.children || (DENSITY_LABEL[state] + (p.percent == null ? '' : ' · ' + p.percent + '%'));
    return h('span', { className: cx('sq-density', 'sq-density--' + state, p.className) },
      h('span', { className: 'sq-density__dot', 'aria-hidden': true }), text);
  }

  function Avatar(p) {
    return h('span', { className: cx('sq-avatar', 'sq-avatar--' + (p.color || 'violet'), p.className), role: p.label ? 'img' : undefined, 'aria-label': p.label }, p.initials);
  }

  function Points(p) {
    return h('span', { className: cx('sq-points', p.className) },
      h('span', { className: 'sq-points__value' }, '+' + p.value),
      p.multiplier ? h('span', { className: 'sq-points__boost' }, p.multiplier + '×') : null);
  }

  function QuestCard(p) {
    var paused = p.state === 'paused';
    var chips = null;
    if (paused && p.pausedNote) chips = h(Density, { state: 'full' }, p.pausedNote);
    else if (!paused && p.reasons && p.reasons.length) chips = p.reasons.map(function (r, i) { return h(Chip, { key: i, kind: 'reason' }, r); });
    return h('article', { className: cx('sq-quest', paused && 'sq-quest--paused', p.className) },
      h('span', { className: cx('sq-quest__tile', 'sq-quest__tile--' + (paused ? 'paused' : (p.color || 'violet'))), 'aria-hidden': true },
        h(Icon, { name: paused ? 'pause' : (p.icon || 'zap'), size: 22 })),
      h('div', { className: 'sq-quest__body' },
        h('h3', { className: 'sq-quest__title' }, p.title),
        p.meta ? h('p', { className: 'sq-quest__meta' }, p.meta) : null,
        chips ? h('div', { className: 'sq-quest__reasons' }, chips) : null),
      paused ? h('span', { className: 'sq-quest__paused' }, p.pausedLabel || 'Paused')
        : (p.points == null ? null : h(Points, { value: p.points, multiplier: p.multiplier })));
  }

  function NextSetCard(p) {
    return h('section', { className: cx('sq-nextset', p.className) },
      h('p', { className: 'sq-nextset__label' }, p.label || 'Your next set'),
      h('h2', { className: 'sq-nextset__artist' }, p.artist),
      h('div', { className: 'sq-nextset__row' },
        h('p', { className: 'sq-nextset__where' }, p.stage + ' · ' + p.time),
        p.eta ? h('span', { className: 'sq-nextset__eta' }, h(Icon, { name: 'walk', size: 13 }), p.eta) : null));
  }

  function ChainProgress(p) {
    var segments = [];
    for (var i = 0; i < p.total; i++) segments.push(h('i', { key: i, className: i < p.done ? 'is-done' : undefined }));
    return h('section', { className: cx('sq-chain', p.className) },
      h('div', { className: 'sq-chain__head' },
        h('h3', { className: 'sq-chain__title' }, p.title),
        h('span', { className: 'sq-chain__count' }, p.done + '/' + p.total)),
      h('div', { className: 'sq-chain__segments', role: 'progressbar', 'aria-label': p.title, 'aria-valuemin': 0, 'aria-valuemax': p.total, 'aria-valuenow': p.done }, segments),
      p.reward ? h('p', { className: 'sq-chain__reward' }, h(Icon, { name: 'gift', size: 16 }), h('span', null, p.reward)) : null);
  }

  function StatCard(p) {
    return h('div', { className: cx('sq-stat', p.className) },
      h('p', { className: 'sq-stat__label' }, p.label),
      h('p', { className: 'sq-stat__value' }, p.value),
      p.delta ? h('p', { className: 'sq-stat__delta' }, p.delta) : null);
  }

  function TabItem(p) {
    var Tag = p.href ? 'a' : 'button';
    return h(Tag, {
      className: cx('sq-tab', p.active && 'sq-tab--active', p.className), href: p.href, onClick: p.onClick,
      type: Tag === 'button' ? 'button' : undefined, 'aria-current': p.active ? 'page' : undefined
    }, h(Icon, { name: p.icon, size: 22 }), h('span', null, p.label));
  }

  var TABS = [
    { id: 'now', label: 'Now', icon: 'zap' },
    { id: 'map', label: 'Map', icon: 'map' },
    { id: 'schedule', label: 'Schedule', icon: 'calendar' },
    { id: 'crew', label: 'Crew', icon: 'users' },
    { id: 'rewards', label: 'Rewards', icon: 'gift' }
  ];
  function TabBar(p) {
    return h('nav', { className: cx('sq-tabbar', p.className), 'aria-label': p.label || 'Main' },
      (p.tabs || TABS).map(function (t) {
        return h(TabItem, {
          key: t.id, icon: t.icon, label: t.label, href: t.href, active: t.id === p.active,
          onClick: p.onSelect ? function () { p.onSelect(t.id); } : undefined
        });
      }));
  }

  function StatusBar(p) {
    return h('div', { className: cx('sq-statusbar', p.className), 'aria-hidden': true },
      h('span', null, p.time || '21:20'),
      h('span', { className: 'sq-statusbar__right' },
        [4, 7, 10, 12].map(function (px) { return h('i', { key: px, style: { height: px } }); }),
        h('span', { className: 'sq-statusbar__battery' }, h('b', null))));
  }

  window.Sidequest = {
    Logo: Logo, Icon: Icon, Button: Button, Chip: Chip, Density: Density, Avatar: Avatar, Points: Points,
    QuestCard: QuestCard, NextSetCard: NextSetCard, ChainProgress: ChainProgress, StatCard: StatCard,
    TabItem: TabItem, TabBar: TabBar, StatusBar: StatusBar,
    icons: ICONS, tabs: TABS
  };
})();
