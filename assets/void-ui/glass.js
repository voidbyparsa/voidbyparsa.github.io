(() => {
  'use strict';
  const namespace = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(namespace, 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  svg.style.cssText = 'position:fixed;width:0;height:0;pointer-events:none;overflow:visible';
  const definitions = document.createElementNS(namespace, 'defs');
  svg.append(definitions);
  document.body.append(svg);
  const maps = new Map();
  const states = new WeakMap();
  const pending = new Set();
  let sequence = 0, scheduled = 0;

  function surfaceMap(width, height, radius) {
    const key = `${width}:${height}:${radius}`;
    if (maps.has(key)) return maps.get(key);
    const canvas = document.createElement('canvas');
    canvas.width = width; canvas.height = height;
    const context = canvas.getContext('2d');
    const pixels = context.createImageData(width, height);
    const halfWidth = width / 2, halfHeight = height / 2;
    const rim = Math.max(7, Math.min(18, halfHeight * .58));
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const px = x + .5 - halfWidth, py = y + .5 - halfHeight;
        const qx = Math.abs(px) - (halfWidth - radius), qy = Math.abs(py) - (halfHeight - radius);
        const ox = Math.max(qx, 0), oy = Math.max(qy, 0), distance = Math.hypot(ox, oy) + Math.min(Math.max(qx, qy), 0) - radius;
        let nx = 0, ny = 0, strength = 0;
        if (distance <= 0 && -distance < rim) {
          if (qx > 0 && qy > 0) { const length = Math.hypot(ox, oy); nx = ox / length * Math.sign(px); ny = oy / length * Math.sign(py); }
          else if (qx > qy) nx = Math.sign(px);
          else ny = Math.sign(py);
          strength = Math.pow(1 + distance / rim, 2);
        }
        const offset = (y * width + x) * 4;
        pixels.data[offset] = Math.round(127.5 + nx * strength * 116);
        pixels.data[offset + 1] = Math.round(127.5 + ny * strength * 116);
        pixels.data[offset + 2] = 128;
        pixels.data[offset + 3] = 255;
      }
    }
    context.putImageData(pixels, 0, 0);
    const url = canvas.toDataURL('image/png');
    if (maps.size > 45) maps.delete(maps.keys().next().value);
    maps.set(key, url);
    return url;
  }

  function node(type, attributes, parent) {
    const element = document.createElementNS(namespace, type);
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
    parent.append(element);
    return element;
  }

  function update(element) {
    const bounds = element.getBoundingClientRect();
    if (bounds.width < 2 || bounds.height < 2) return;
    const width = Math.max(2, Math.round(bounds.width)), height = Math.max(2, Math.round(bounds.height));
    const radius = Math.round(Math.min(parseFloat(getComputedStyle(element).borderTopLeftRadius) || 20, width / 2, height / 2));
    const key = `${width}:${height}:${radius}`;
    let state = states.get(element);
    if (state?.key === key) {
      element.style.setProperty('--liquid-filter', `url("#${state.id}")`);
      return;
    }
    state?.filter.remove();
    const id = `void-liquid-${++sequence}`;
    const filter = node('filter', { id, filterUnits: 'userSpaceOnUse', primitiveUnits: 'userSpaceOnUse', x: '0', y: '0', width, height, 'color-interpolation-filters': 'sRGB' }, definitions);
    node('feImage', { href: surfaceMap(width, height, radius), x: '0', y: '0', width, height, preserveAspectRatio: 'none', result: 'lens-surface' }, filter);
    const scales = element.matches('.site-header') ? [52, 34, 16] : [42, 27, 12];
    const matrices = [
      '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0',
      '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0',
      '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0',
    ];
    ['r', 'g', 'b'].forEach((channel, index) => {
      node('feDisplacementMap', { in: 'SourceGraphic', in2: 'lens-surface', scale: scales[index], xChannelSelector: 'R', yChannelSelector: 'G', result: `refracted-${channel}` }, filter);
      node('feColorMatrix', { in: `refracted-${channel}`, type: 'matrix', values: matrices[index], result: `channel-${channel}` }, filter);
    });
    node('feBlend', { in: 'channel-r', in2: 'channel-g', mode: 'screen', result: 'red-green' }, filter);
    node('feBlend', { in: 'red-green', in2: 'channel-b', mode: 'screen' }, filter);
    element.style.setProperty('--liquid-filter', `url("#${id}")`);
    element.dataset.liquidGlass = 'refractive';
    states.set(element, { key, id, filter });
  }

  const observer = new ResizeObserver(entries => {
    for (const entry of entries) pending.add(entry.target);
    if (scheduled) return;
    scheduled = requestAnimationFrame(() => {
      scheduled = 0;
      for (const element of pending) update(element);
      pending.clear();
    });
  });
  document.querySelectorAll('.glass, .startup-enter').forEach(element => observer.observe(element));
})();
