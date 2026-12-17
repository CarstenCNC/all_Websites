(() => {
  'use strict';

  // Payloads are planning classes. Dimensions approximate the illustrated pose,
  // not a particular manufacturer's mounting footprint or working envelope.
  const robots = {
    cobot: {5: 0.48, 10: 0.58, 15: 0.67, 20: 0.72, 25: 0.77, 30: 0.84, 35: 0.92, 50: 1.05},
    industrial: {15: 0.73, 20: 0.82, 30: 0.93, 40: 1, 60: 1.12, 90: 1.23, 120: 1.33,
      150: 1.43, 210: 1.58, 300: 1.74, 400: 1.92, 500: 2.06}
  };
  // Illustrative envelopes [X, Z, height] in the displayed pose, not reach
  // or installation clearances. The camera sizes include the stand.
  const models = {
    kuka: {
      agilus: { name: 'KR AGILUS', spec: ['KR 6 R900-2 · 6 kg'], size: [0.77, 0.306, 1] },
      cybertech: { name: 'KR CYBERTECH', spec: ['KR 20 R1810-2 · 20 kg'], size: [1.57, 0.587, 1.8] },
      quantec: { name: 'KR QUANTEC', spec: ['KR 210 R2700-2 · 210 kg'], size: [2.45, 0.965, 2.6] }
    },
    keyence: {
      vision: { name: 'CV-X', spec: ['Prüfkamera mit Ringlicht', 'Inspection camera with ring light'], size: [0.56, 0.54, 1.52] },
      sensor: { name: 'IV3', spec: ['Vision-Sensor', 'Vision sensor'], size: [0.56, 0.54, 1.35] },
      reader: { name: 'SR-X', spec: ['1D/2D-Codeleser', '1D/2D code reader'], size: [0.56, 0.54, 1.35] }
    }
  };
  const machines = {
    mill: ['CNC-Fräszentrum', 'CNC machining centre', [2.4, 1.65, 2.19]],
    lathe: ['CNC-Drehmaschine', 'CNC lathe', [3.3, 1.7, 1.95]],
    press: ['Presse', 'Forming press', [2.2, 1.8, 2.85]],
    injection: ['Spritzgießmaschine', 'Injection moulding machine', [4.8, 1.5, 2.1]],
    inspection: ['Mess- und Prüfstation', 'Gauging and inspection station', [1.35, 1.05, 1.75]]
  };
  const safety = {
    beam: ['Sicherheitslichtschranke', 'Safety light beam', [1.6, 0.26, 1.2]],
    curtain: ['Sicherheitslichtvorhang', 'Safety light curtain', [1.6, 0.26, 1.65]],
    scanner: ['Sicherheits-Laserscanner', 'Safety laser scanner', [0.35, 0.3, 0.45]],
    estop: ['Not-Halt-Säule', 'Emergency stop station', [0.32, 0.32, 1.15]]
  };
  const families = {industrial: ['Industrieroboter', 'Industrial robot'], cobot: ['Cobot', 'Cobot']};
  const gates = {hinged: ['Drehtür', 'Hinged door'], sliding: ['Schiebetür', 'Sliding door']};
  const locks = {
    switch: ['Sicherheitsschalter', 'Safety interlock switch'],
    locking: ['Sicherheitsschloss mit Zuhaltung', 'Guard locking switch'],
    escape: ['Zuhaltung mit Fluchtentriegelung', 'Guard locking with escape release']
  };
  const initial = {
    kuka: {model: 'cybertech'}, keyence: {model: 'vision'},
    robot: {family: 'industrial', payload: 40}, machine: {model: 'mill'},
    fence: {width: 2, height: 1.8}, gate: {kind: 'hinged', width: 1, height: 1.8, lock: 'locking'},
    conveyor: {length: 2.25, width: 0.8}, safety: {device: 'beam'}, pallet: {}
  };
  const heights = [1.4, 1.8, 2, 2.2];
  const gateWidths = {hinged: [0.8, 1, 1.2, 1.5], sliding: [1, 1.5, 2, 2.5, 3]};
  const defaults = type => ({...initial[type]});
  const numberFormats = {de: new Intl.NumberFormat('de-DE'), en: new Intl.NumberFormat('en-GB')};

  function fields(item, lang) {
    const index = lang === 'de' ? 0 : 1;
    const text = (de, en) => index === 0 ? de : en;
    const options = item.options || initial[item.type];
    const choice = (key, label, entries) => ({key, label, values:
      Object.entries(entries).map(([value, labels]) => ({value, label: labels[index]}))});
    const sizes = (key, label, values, unit) => ({key, label, values: values.map(value => ({
      value, label: numberFormats[lang].format(value) + ' ' + unit
    }))});
    const width = text('Elementbreite', 'Panel width');
    const height = text('Elementhöhe', 'Panel height');
    switch (item.type) {
      case 'kuka':
      case 'keyence':
        return [{ key: 'model', label: text('Modell', 'Model'), illustrated: true,
          values: Object.entries(models[item.type]).map(([value, {name, spec}]) =>
            ({ value, label: name, spec: spec[index] || spec[0] })) }];
      case 'robot':
        return [choice('family', text('Roboterart', 'Robot family'), families),
          sizes('payload', text('Traglast inkl. Greifer', 'Payload incl. gripper'), Object.keys(robots[options.family]).map(Number), 'kg')];
      case 'machine':
        return [choice('model', text('Maschinentyp', 'Machine type'), machines)];
      case 'fence':
        return [sizes('width', width, [0.5, 0.8, 1, 1.2, 1.5, 2], 'm'), sizes('height', height, heights, 'm')];
      case 'gate':
        return [choice('kind', text('Türbauart', 'Door type'), gates),
          sizes('width', width, gateWidths[options.kind], 'm'), sizes('height', height, heights, 'm'),
          choice('lock', text('Türüberwachung', 'Door interlock'), locks)];
      case 'conveyor':
        return [{key: 'length', label: text('Bandlänge (m)', 'Conveyor length (m)'), min: 0.5, max: 12, step: 0.05},
          {key: 'width', label: text('Bandbreite (m)', 'Conveyor width (m)'), min: 0.2, max: 2, step: 0.05}];
      case 'safety':
        return [choice('device', text('Schutzeinrichtung', 'Safety device'), safety)];
      default:
        return [];
    }
  }

  function change(item, key, input) {
    const spec = fields(item, 'en').find(field => field.key === key);
    if (!spec || input === null || String(input).trim() === '') return null;
    let value;
    if (spec.values) {
      const match = spec.values.find(option => String(option.value) === String(input));
      if (!match) return null;
      value = match.value;
    } else {
      value = Number(input);
      const steps = (value - spec.min) / spec.step;
      if (!Number.isFinite(value) || value < spec.min || value > spec.max || Math.abs(steps - Math.round(steps)) > 1e-7) return null;
      value = Math.round(value * 100) / 100;
    }
    const next = {...initial[item.type], ...item.options, [key]: value};
    if (key === 'family' && !Object.hasOwn(robots[value], next.payload)) next.payload = value === 'cobot' ? 10 : 40;
    if (key === 'kind' && !gateWidths[value].includes(next.width)) next.width = 1;
    return next;
  }

  function size(item) {
    const o = item.options || initial[item.type];
    switch (item.type) {
      case 'kuka':
      case 'keyence': return models[item.type][o.model].size;
      case 'robot': return [1.8, 1.3, 2.12].map(m => m * robots[o.family][o.payload]);
      case 'machine': return machines[o.model][2];
      case 'fence': return [o.width, 0.26, o.height];
      case 'gate': return [o.width, 0.28, o.height];
      case 'conveyor': return [o.length, o.width, 0.9];
      case 'safety': return safety[o.device][2];
      case 'pallet': return [1.2, 0.8, 0.49];
    }
  }

  function describe(item, lang) {
    const o = item.options || initial[item.type];
    const i = lang === 'de' ? 0 : 1;
    const dimensions = (a, b) => [a,b].map(n => numberFormats[lang].format(n)).join(' × ') + ' m';
    switch (item.type) {
      case 'kuka':
      case 'keyence': {
        const { name, spec } = models[item.type][o.model];
        return name + ' · ' + (spec[i] || spec[0]);
      }
      case 'robot': return families[o.family][i] + ' ' + o.payload + ' kg';
      case 'machine': return machines[o.model][i];
      case 'fence': return dimensions(o.width, o.height);
      case 'gate': return [gates[o.kind][i], dimensions(o.width, o.height), locks[o.lock][i]].join(' · ');
      case 'conveyor': return dimensions(o.length, o.width);
      case 'safety': return safety[o.device][i];
      default: return '';
    }
  }

  function key(item) {
    const options = item.options || initial[item.type];
    return [item.type, ...Object.keys(initial[item.type]).map(field => options[field])].join('/');
  }

  const modelName = item => models[item.type][item.options.model].name;
  window.CellCatalog = {defaults, fields, change, describe, size, key, modelName};
})();
