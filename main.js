// Draws the invented plan in the first screen and runs its "Fix errors" / "Undo" demo.
{
  const byId = id => document.getElementById(id);
  const housing = 'var(--housing)', centre = '#d39a6a', school = '#ef8f7c', care = '#f3b7c6';

  // Each point is [x, y], or [x, y, errorX, errorY] when the point is wrong before the fix.
  const zones = [
    { fill: housing, points: [[-400, 349], [230, 268], [250, 412], [-400, 495]] },
    { fill: housing, points: [[264, 264], [430, 243, 462, 239], [450, 387, 484, 383], [283, 408]] },
    { fill: centre, points: [[430, 243], [590, 222], [610, 366], [450, 387]] },
    { fill: school, points: [[-400, 526], [254, 442], [276, 590], [-400, 676]] },
    { fill: care, points: [[288, 437], [456, 417], [478, 566], [308, 588]] },
    { fill: housing, points: [[456, 417, 490, 413], [616, 396], [638, 546], [478, 566]] },
    { fill: housing, points: [[-400, 706], [280, 620], [345, 1100], [-400, 1100]] },
    { fill: housing, points: [[312, 616], [643, 574], [715, 1100], [378, 1100]] },
  ];
  const marks = {
    overlap: [[430, 243], [430, 243, 462, 239], [450, 387, 484, 383], [450, 387]],
    gap: [[456, 417], [456, 417, 490, 413], [478, 566]],
  };

  // error = 1 shows the wrong geometry, error = 0 the corrected one.
  const toPoints = (points, error) => points
    .map(([x, y, ex = x, ey = y]) => `${x + (ex - x) * error},${y + (ey - y) * error}`)
    .join(' ');

  byId('zones').innerHTML = zones.map(z => `<polygon fill="${z.fill}"/>`).join('');
  const polygons = [...byId('zones').children];

  // Buildings: [x, y, width, height], turned to follow the streets.
  const buildings = [
    [30, 345, 56, 34], [104, 336, 56, 34], [178, 326, 40, 62], [300, 330, 44, 44], [362, 322, 44, 44],
    [500, 300, 78, 48], [40, 535, 130, 34], [208, 478, 38, 78], [330, 500, 104, 48],
    [510, 480, 40, 50], [570, 472, 40, 50], [40, 665, 60, 34], [130, 654, 60, 34], [345, 635, 60, 34], [430, 625, 60, 34],
  ];
  byId('buildings').innerHTML = buildings.map(([x, y, w, h]) =>
    `<g transform="rotate(-7.3 ${x} ${y})"><rect x="${x + 6}" y="${y + 7}" width="${w}" height="${h}" fill="#1c2430" fill-opacity=".28"/>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="#1c2430" stroke-width="2"/>` +
    `<path d="M${x} ${y + h / 2}h${w}" stroke="#1c2430" stroke-opacity=".35" stroke-width="1.5"/></g>`).join('');

  const trees = [
    [30, 215, 17], [170, 160, 15], [205, 205, 19], [262, 178, 14], [320, 190, 20], [385, 165, 16], [440, 172, 20],
    [500, 125, 16], [545, 155, 20], [610, 120, 17], [665, 150, 20], [655, 255, 18], [680, 330, 20], [650, 400, 14],
    [685, 455, 19], [672, 530, 15], [690, 610, 20],
  ];
  byId('trees').innerHTML = trees.map(([x, y, r]) =>
    `<circle cx="${x + 5}" cy="${y + 6}" r="${r}" fill="#1c2430" fill-opacity=".2"/><circle cx="${x}" cy="${y}" r="${r}" fill="#5c9a4a"/>` +
    `<circle cx="${x - r * .25}" cy="${y - r * .3}" r="${r * .55}" fill="#7db866"/>`).join('');

  const draw = error => {
    polygons.forEach((p, i) => p.setAttribute('points', toPoints(zones[i].points, error)));
    for (const [id, points] of Object.entries(marks)) {
      byId(id).setAttribute('points', toPoints(points, error));
      byId(id).style.display = error ? '' : 'none';
    }
    byId('pins').style.opacity = error;
  };

  const button = byId('plan-fix'), status = byId('plan-status'), title = byId('plan-title');
  const errorText = status.innerHTML, errorTitle = title.textContent;
  let error = 1, fixed = false, frame = 0;
  draw(error);

  button.addEventListener('click', () => {
    fixed = !fixed;
    button.textContent = fixed ? 'Undo' : 'Fix errors';
    status.innerHTML = fixed ? '<strong>No errors.</strong> The overlap is trimmed and the corner is snapped.' : errorText;
    title.textContent = fixed ? errorTitle.replace('Two geometry errors are marked.', 'It has no geometry errors.') : errorTitle;

    const from = error, to = fixed ? 0 : 1, start = performance.now();
    const time = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 600;
    cancelAnimationFrame(frame);
    const step = now => {
      const t = Math.min(1, Math.max(0, (now - start) / time));
      error = from + (to - from) * (1 - (1 - t) ** 3);
      draw(error);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  });
}
