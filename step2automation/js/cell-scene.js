(() => {
  'use strict';

  const radians = degrees => degrees * Math.PI / 180;
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const minus = (a, b) => a.map((v, i) => v - b[i]);
  const cross = (a, b) => [
    a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]
  ];
  function unit(a) {
    const length = Math.hypot(...a);
    return a.map(v => v / length);
  }

  function model(build) {
    const faces = [];
    function face(points, colour, outward) {
      let normal = unit(cross(minus(points[1], points[0]), minus(points[2], points[0])));
      if (dot(normal, outward) < 0) normal = normal.map(v => -v);
      faces.push({ points, normal, colour: parseInt(colour.slice(1), 16) });
    }
    // Boxes are specified by their centre in X/Z and their base elevation.
    function box(x, y, z, width, height, depth, colour) {
      const l = x - width / 2, r = x + width / 2, b = z - depth / 2, f = z + depth / 2, t = y + height;
      face([[l,t,b],[l,t,f],[r,t,f],[r,t,b]], colour, [0,1,0]);
      face([[l,y,f],[r,y,f],[r,t,f],[l,t,f]], colour, [0,0,1]);
      face([[r,y,b],[l,y,b],[l,t,b],[r,t,b]], colour, [0,0,-1]);
      face([[l,y,b],[l,y,f],[l,t,f],[l,t,b]], colour, [-1,0,0]);
      face([[r,y,f],[r,y,b],[r,t,b],[r,t,f]], colour, [1,0,0]);
      face([[l,y,b],[r,y,b],[r,y,f],[l,y,f]], colour, [0,-1,0]);
    }
    function shaft(a, b, rA, rB, colour, sides = 12) {
      const axis = unit(minus(b, a));
      const u = unit(cross(axis, Math.abs(axis[1]) > 0.8 ? [1,0,0] : [0,1,0]));
      const v = cross(axis, u);
      const directions = Array.from({ length: sides }, (_, i) => {
        const angle = i * Math.PI * 2 / sides;
        return u.map((value, j) => value * Math.cos(angle) + v[j] * Math.sin(angle));
      });
      const ring = (centre, radius) => directions.map(d => d.map((value, i) => centre[i] + radius * value));
      const bottom = ring(a, rA), top = ring(b, rB);
      face(bottom, colour, axis.map(value => -value));
      face(top, colour, axis);
      directions.forEach((dir, i) => {
        const j = (i + 1) % sides;
        face([bottom[i],bottom[j],top[j],top[i]], colour, dir);
      });
    }
    // Keep the original label plane when the BSP splits it. Each visible
    // fragment clips the same projected lettering, like a printed decal.
    function badge(points, text, colour) {
      const normal = unit(cross(minus(points[3], points[0]), minus(points[1], points[0])));
      faces.push({points, normal, label: {points, text, colour}});
    }
    build(box, shaft, face, badge);
    const min = [Infinity,Infinity,Infinity], max = [-Infinity,-Infinity,-Infinity];
    for (const { points } of faces) for (const vertex of points) {
      vertex.forEach((v, i) => { min[i] = Math.min(min[i],v); max[i] = Math.max(max[i],v); });
    }
    return {
      tree: partition(faces), centre: [(min[0]+max[0])/2,min[1],(min[2]+max[2])/2],
      span: max.map((value,i) => value-min[i])
    };
  }

  // A static BSP per component keeps windows, joints and mesh wires correctly
  // occluded from every camera angle, including a vertical plan view.
  function partition(faces) {
    if (!faces.length) return null;
    const plane = faces[Math.floor(faces.length / 2)];
    const n = plane.normal, distance = dot(n, plane.points[0]);
    const front = [], back = [], flat = [];
    const epsilon = 0.00001;
    for (const polygon of faces) {
      const points = polygon.points;
      const distances = points.map(p => dot(n, p) - distance);
      const positive = distances.some(d => d > epsilon), negative = distances.some(d => d < -epsilon);
      if (!(positive && negative)) {
        (positive ? front : negative ? back : flat).push(polygon);
        continue;
      }
      const frontVertices = [], backVertices = [];
      points.forEach((a, i) => {
        const j = (i + 1) % points.length, da = distances[i], db = distances[j];
        if (da >= -epsilon) frontVertices.push(a);
        if (da <= epsilon) backVertices.push(a);
        if ((da > epsilon && db < -epsilon) || (da < -epsilon && db > epsilon)) {
          const intersection = a.map((value, k) => value + (points[j][k] - value) * da / (da - db));
          frontVertices.push(intersection);
          backVertices.push(intersection);
        }
      });
      front.push({ ...polygon, points: frontVertices });
      back.push({ ...polygon, points: backVertices });
    }
    return { n, flat, front: partition(front), back: partition(back) };
  }

  const steel = '#8b9b9d', iron = '#39484b', foot = '#55646a', silver = '#cad2cf';
  const amber = '#ee8d31', joint = '#ba6825', rubber = '#283335';
  const enamel = '#bacac5', blue = '#5490a7', yellow = '#edbb45';
  function display(box, x, y, z) {
    box(x,y,z,0.43,0.49,0.09,iron);
    box(x,y+0.18,z+0.05,0.33,0.24,0.017,'#4d737b');
    for (let i=0; i<3; i++) box(x-0.1+0.1*i,y+0.085,z+0.05,0.05,0.045,0.019,silver);
  }
  function gate(box, shaft, kind, lock) {
    for (const x of [-0.95,0.95]) {
      box(x,0,0,0.14,0.055,0.29,foot);
      box(x,0.055,0,0.11,1.77,0.12,yellow);
    }
    // The sliding leaf hangs from its guide, the swing leaf sits on two hinges.
    const leafWidth = 1.74;
    const left = -leafWidth/2, right = leafWidth/2;
    for (const x of [left,right]) box(x,0.13,0,0.065,1.54,0.065,foot);
    for (const y of [0.13,0.77,1.63]) box(0,y,0,leafWidth,0.05,0.065,foot);
    for (let i=1;i<12;i++) box(left+leafWidth*i/12,0.18,0,0.014,1.45,0.014,steel);
    for (let i=1;i<8;i++) box(0,0.16+0.18*i,0.016,leafWidth,0.014,0.014,steel);
    if (kind === 'sliding') {
      box(0,1.81,0,2.0,0.11,0.16,'#e1ac35');
      box(0,1.865,0.087,2.0,0.03,0.018,foot);
      for (const x of [left+0.13,right-0.13]) {
        box(x,1.66,0,0.07,0.18,0.06,iron);
        shaft([x,1.85,0.087],[x,1.85,0.12],0.06,0.06,rubber);
      }
    } else {
      for (const y of [0.29,1.37]) shaft([-0.9,y,0.062],[-0.9,y+0.17,0.062],0.051,0.051,silver);
    }
    if (lock === 'escape') {
      box(0,0.87,0.066,leafWidth*0.78,0.11,0.12,'#cb513f');
      box(right-0.045,0.76,0.048,0.16,0.34,0.12,yellow);
    } else if (lock === 'locking') {
      box(right-0.06,0.77,0.062,0.20,0.37,0.15,yellow);
      box(right-0.06,0.95,0.144,0.13,0.14,0.05,iron);
      box(right-0.17,0.84,0.14,0.29,0.055,0.06,iron);
    } else {
      box(right,1.38,0.045,0.12,0.16,0.1,'#55746c');
      box(right-0.11,0.84,0.07,0.17,0.045,0.09,silver);
    }
  }
  function opticalGuard(box, count) {
    for (const x of [-0.63,0.63]) {
      box(x,0,0,0.19,0.04,0.22,foot);
      box(x,0.04,0,0.09,1.53,0.11,yellow);
      box(x,0.19,0.055,0.058,1.28,0.03,iron);
    }
    for (let i=0;i<count;i++) {
      const y = count === 1 ? 0.84 : 0.29+i*1.1/(count-1);
      box(0,y,0,1.22,0.012,0.015,count === 1 ? '#d16955' : '#86bdc3');
    }
  }
  const builders = {
    cobot(box, shaft) {
      const mount = [-0.4,0.17,0], shoulder = [-0.4,0.45,0];
      const elbow = [-0.57,1.23,0.08], wrist = [0.07,1.54,0.08], tool = [0.42,1.31,0];
      box(-0.4,0,0,0.44,0.06,0.41,foot);
      shaft([-0.4,0.06,0],mount,0.17,0.15,steel,16);
      shaft(mount,shoulder,0.112,0.112,silver,16);
      shaft(shoulder,elbow,0.098,0.085,silver,16);
      shaft(elbow,wrist,0.083,0.074,silver,16);
      shaft(wrist,tool,0.066,0.057,silver,16);
      for (const [pivot, radius] of [[shoulder,0.145],[elbow,0.122],[wrist,0.096],[tool,0.072]]) {
        const [x,y,z] = pivot;
        shaft([x,y,z-radius],[x,y,z+radius],radius,radius,enamel,16);
        shaft([x,y,z+radius],[x,y,z+radius+0.018],radius*0.81,radius*0.77,blue,16);
      }
      box(tool[0],1.18,0,0.135,0.095,0.15,rubber);
      for (const z of [-0.055,0.055]) box(tool[0],1.07,z,0.034,0.12,0.03,steel);
    },
    lathe(box,shaft) {
      box(0,0,0,2.82,0.72,1.14,foot);
      box(0,0.72,-0.41,2.84,0.95,0.24,enamel);
      box(0,0.72,0,2.86,0.12,1.16,silver);
      box(-0.98,0.84,0,0.89,0.97,1.11,enamel);
      shaft([-0.54,1.3,0.01],[-0.33,1.3,0.01],0.28,0.28,iron,16);
      shaft([-0.33,1.3,0.01],[0.44,1.3,0.01],0.107,0.107,'#b3c2c3',12);
      for (const z of [-0.19,0.28]) box(0.44,0.84,z,1.75,0.08,0.085,steel);
      box(0.12,0.92,0.2,0.48,0.16,0.57,iron);
      box(0.10,1.08,0.23,0.26,0.17,0.21,'#65968e');
      box(0.97,0.92,0,0.57,0.56,0.57,enamel);
      shaft([0.69,1.3,0.01],[0.45,1.3,0.01],0.105,0.035,silver);
      display(box,-0.99,1.15,0.54);
    },
    press(box,shaft) {
      box(0,0,0,1.68,0.16,1.27,iron);
      box(0,0.16,0,1.55,0.62,1.15,'#709e93');
      box(0,0.78,0,1.49,0.12,1.09,silver);
      for (const x of [-0.68,0.68]) for (const z of [-0.4,0.4]) {
        shaft([x,0.9,z],[x,2.02,z],0.078,0.078,silver);
      }
      box(0,1.98,0,1.66,0.37,1.22,'#6c9e8e');
      shaft([0,2.35,0],[0,2.57,0],0.29,0.27,foot);
      shaft([0,1.59,0],[0,1.99,0],0.21,0.21,steel);
      box(0,1.47,0,1.04,0.14,0.73,iron);
      box(0,0.9,0,0.81,0.12,0.59,iron);
      box(0,1.49,0.373,1.03,0.065,0.018,yellow);
    },
    injection(box,shaft) {
      box(0,0,0,3.54,0.61,1.05,foot);
      box(-0.97,0.61,0,1.5,0.97,1.07,'#8eb0a4');
      box(-0.95,0.86,0.55,1.11,0.54,0.05,iron);
      box(-0.95,0.91,0.58,0.96,0.43,0.02,'#659295');
      for (const x of [-0.12,0.51,1.38]) box(x,0.61,0,0.13,0.41,0.49,steel);
      shaft([-0.26,1.07,0],[1.37,1.07,0],0.15,0.19,iron);
      for (let i=0;i<6;i++) {
        const x = -0.07+i*0.22;
        shaft([x,1.07,0],[x+0.11,1.07,0],0.185,0.185,'#c6ad72');
      }
      box(1.48,0.64,0,0.51,0.65,0.7,enamel);
      shaft([1.3,1.28,0],[1.3,1.52,0],0.09,0.09,silver);
      shaft([1.3,1.52,0],[1.3,1.91,0],0.09,0.31,silver,16);
      shaft([1.3,1.91,0],[1.3,1.98,0],0.31,0.31,steel,16);
    },
    inspection(box,shaft) {
      for (const x of [-0.62,0.62]) for (const z of [-0.44,0.44]) box(x,0,z,0.23,0.61,0.21,foot);
      box(0,0.61,0,1.68,0.22,1.24,iron);
      for (const x of [-0.69,0.69]) {
        box(x,0.83,0,0.17,0.065,1.15,silver);
        box(x,0.895,-0.05,0.2,0.82,0.24,enamel);
      }
      box(0,1.67,-0.05,1.6,0.25,0.28,blue);
      box(0.1,1.55,0.09,0.24,0.42,0.21,enamel);
      shaft([0.1,1.22,0.11],[0.1,1.56,0.11],0.064,0.064,steel);
      shaft([0.1,1.12,0.11],[0.1,1.22,0.11],0.013,0.04,rubber);
      box(0.1,0.83,0.1,0.53,0.16,0.34,'#bd9b72');
    },
    beam(box) { opticalGuard(box,1); },
    curtain(box) { opticalGuard(box,13); },
    scanner(box,shaft) {
      box(0,0,0,0.31,0.045,0.26,foot);
      shaft([0,0.045,0],[0,0.32,0],0.058,0.058,steel);
      box(0,0.32,0,0.27,0.14,0.23,yellow);
      shaft([0,0.46,0],[0,0.58,0],0.147,0.144,'#344e5b',16);
      shaft([0,0.58,0],[0,0.615,0],0.15,0.143,yellow,16);
    },
    estop(box,shaft) {
      box(0,0,0,0.29,0.06,0.24,foot);
      box(0,0.06,0,0.085,0.78,0.085,steel);
      box(0,0.84,0,0.25,0.25,0.17,yellow);
      shaft([0,0.97,0.085],[0,0.97,0.13],0.054,0.054,iron);
      shaft([0,0.97,0.13],[0,0.97,0.17],0.091,0.091,'#d94e39',16);
    },
    robot(box, shaft) {
      const spindle = (x, y, z1, z2, radius, colour) => shaft([x,y,z1],[x,y,z2],radius,radius,colour,16);
      box(-0.4, 0, 0, 0.9, 0.09, 0.85, foot);
      for (const x of [-0.76, -0.04]) for (const z of [-0.34, 0.34]) {
        shaft([x,0.09,z],[x,0.12,z],0.045,0.045,silver,6);
      }
      shaft([-0.4,0.09,0],[-0.4,0.25,0],0.36,0.36,rubber,18);
      shaft([-0.4,0.25,0],[-0.4,0.49,0],0.36,0.27,amber,18);
      box(-0.4, 0.46, 0, 0.41, 0.28, 0.44, amber);
      shaft([-0.39,0.68,0],[-0.67,1.58,0],0.205,0.155,amber,8);
      shaft([-0.2,0.72,-0.17],[-0.45,1.43,-0.17],0.07,0.07,iron,10);
      shaft([-0.45,1.43,-0.17],[-0.52,1.64,-0.17],0.042,0.042,silver,10);
      spindle(-0.4,0.69,-0.26,0.26,0.245,joint);
      spindle(-0.4,0.69,0.26,0.292,0.16,iron);
      spindle(-0.4,0.69,0.292,0.308,0.075,silver);
      shaft([-0.66,1.59,0],[0.12,1.99,0],0.18,0.135,amber,8);
      spindle(-0.66,1.59,-0.19,0.19,0.217,amber);
      spindle(-0.66,1.59,0.19,0.218,0.126,iron);
      shaft([-0.6,1.82,-0.08],[0.12,2.1,-0.08],0.035,0.035,rubber,8);
      spindle(0.12,1.99,-0.16,0.16,0.154,joint);
      shaft([0.13,1.99,0],[0.57,1.77,0],0.13,0.087,amber,10);
      shaft([0.55,1.78,0],[0.68,1.68,0],0.104,0.09,iron,12);
      box(0.68,1.56,0,0.24,0.13,0.24,silver);
      for (const z of [-0.09,0.09]) {
        box(0.72,1.4,z,0.06,0.16,0.045,iron);
        box(0.72,1.39,z * 0.79,0.06,0.035,0.065,rubber);
      }
    },
    machine(box, shaft) {
      box(0,0,0,2.21,0.17,1.47,iron);
      box(0,0.17,-0.035,2.35,1.68,1.48,'#bdc9c8');
      box(0,1.85,-0.035,2.4,0.08,1.53,'#d7e0da');
      box(0,0.18,0.727,2.34,0.24,0.08,foot);
      for (const x of [-0.81,-0.11]) {
        box(x,0.43,0.726,0.68,1.37,0.1,'#e2e8e2');
        box(x,0.89,0.784,0.54,0.66,0.022,iron);
        box(x,0.94,0.799,0.46,0.55,0.014,'#628b91');
        box(x,1.36,0.81,0.45,0.035,0.009,'#96b2b1');
      }
      box(-0.50,0.83,0.799,0.033,0.34,0.05,iron);
      box(-0.42,0.83,0.799,0.033,0.34,0.05,iron);
      box(0.73,0.83,0.735,0.56,0.77,0.14,foot);
      box(0.73,1.17,0.808,0.44,0.32,0.02,'#22393f');
      box(0.71,1.37,0.822,0.31,0.024,0.006,'#8dc6c0');
      for (let i = 0; i < 4; i++) box(0.59 + i * 0.085,1.01,0.811,0.047,0.055,0.018,silver);
      box(0.87,0.89,0.813,0.063,0.07,0.018,'#d9633c');
      for (let i = 0; i < 7; i++) {
        box(1.179,0.57 + i * 0.071,-0.29,0.011,0.025,0.54,foot);
      }
      box(-0.52,1.93,-0.18,0.76,0.055,0.54,foot);
      for (let i = 0; i < 6; i++) box(-0.82 + i * 0.12,1.985,-0.18,0.055,0.012,0.48,steel);
      shaft([0.94,1.93,-0.51],[0.94,2.08,-0.51],0.046,0.046,foot,10);
      shaft([0.94,2.08,-0.51],[0.94,2.19,-0.51],0.061,0.061,'#7fc26c',10);
    },
    fence(box) {
      const yellow = '#e9b848', wire = '#697570';
      for (const x of [-0.93,0.93]) {
        box(x,0,0,0.14,0.045,0.26,foot);
        box(x,0.045,0,0.083,1.7,0.085,yellow);
        box(x,1.745,0,0.09,0.035,0.09,iron);
      }
      for (const x of [-0.865,0.865]) box(x,0.16,0,0.032,1.47,0.04,iron);
      for (const y of [0.15,1.61]) box(0,y,0,1.75,0.045,0.046,iron);
      for (let i = 1; i < 14; i++) box(-0.87 + i * 0.124,0.19,0,0.012,1.42,0.012,wire);
      for (let i = 1; i < 9; i++) box(0,0.16 + i * 0.16,0.009,1.71,0.012,0.011,wire);
    },
    conveyor(box, shaft, length) {
      const stands = Math.max(2,Math.ceil(length/2) + 1);
      const standSpan = Math.max(0.25,length - 0.45);
      for (let i=0; i<stands; i++) {
        const x = standSpan * (i/(stands-1) - 0.5);
        for (const z of [-0.27,0.27]) {
          box(x,0,z,0.13,0.05,0.13,rubber);
          box(x,0.05,z,0.062,0.72,0.062,steel);
        }
        box(x,0.22,0,0.07,0.06,0.57,steel);
      }
      for (const z of [-0.345,0.345]) {
        box(0,0.72,z,length,0.14,0.074,foot);
        box(0,0.84,z,length,0.025,0.078,silver);
      }
      const rollerX = length/2 - 0.08;
      box(0,0.74,0,rollerX*2,0.135,0.61,'#455e5c');
      for (const x of [-rollerX,rollerX]) {
        shaft([x,0.807,-0.31],[x,0.807,0.31],0.068,0.068,'#455e5c',12);
      }
      for (let i=0; i<Math.floor(length); i++) {
        box(-length/2+0.5+i,0.875,0,0.013,0.006,0.59,'#83958c');
      }
      box(rollerX-0.09,0.51,0.18,0.28,0.2,0.32,iron);
    },
    pallet(box) {
      const wood = '#c69a66', grain = '#ab825d';
      for (const z of [-0.32,0,0.32]) {
        box(0,0,z,1.2,0.028,0.15,wood);
        for (const x of [-0.49,0,0.49]) box(x,0.028,z,0.18,0.085,0.14,grain);
      }
      for (let i = 0; i < 5; i++) box(0,0.113,-0.326 + i * 0.163,1.2,0.041,0.144,wood);
      for (const x of [-0.276,0.276]) {
        box(x,0.154,0,0.53,0.32,0.67,'#c9b392');
        box(x,0.474,0,0.067,0.008,0.673,'#988974');
        box(x,0.154,0.336,0.067,0.32,0.009,'#988974');
        box(x - 0.13,0.25,0.338,0.13,0.1,0.006,'#e9ebdd');
      }
    }
  };
  const models = new Map();
  function getModel(item) {
    let key = item.type;
    const options = item.options || {};
    if (key === 'robot' && options.family === 'cobot') key = 'cobot';
    if (key === 'machine' && ['lathe','press','injection','inspection'].includes(options.model)) key = options.model;
    if (key === 'safety') key = options.device || 'beam';
    let build = builders[key];
    if (key === 'kuka' || key === 'keyence') {
      const builder = key === 'kuka' ? window.buildKuka : window.buildKeyence;
      key = window.CellCatalog.key(item);
      build = (box, shaft, face, badge) => builder(box, shaft, face, options.model, badge);
    }
    if (key === 'gate') {
      const kind = options.kind === 'sliding' ? 'sliding' : 'hinged';
      const lock = ['escape','locking'].includes(options.lock) ? options.lock : 'switch';
      key = [key,kind,lock].join('-');
      build = (box,shaft) => gate(box,shaft,kind,lock);
    }
    if (key === 'conveyor') {
      // Reuse a metre-length mesh with the appropriate number of supports.
      // Fractional dimensions are applied to each instance below.
      const metres = Math.min(12,Math.max(1,Math.round(options.length || 2.25)));
      key = 'conveyor-' + metres;
      build = (box,shaft) => builders.conveyor(box,shaft,metres);
    }
    if (!models.has(key)) models.set(key, model(build));
    return models.get(key);
  }

  function camera(width, height, yaw, top, area, maxHeight) {
    const angle = radians(yaw), elevation = radians(top ? 90 : 33);
    const s = Math.sin(angle), c = Math.cos(angle), up = Math.sin(elevation), rise = Math.cos(elevation);
    const halfWidth = (area.width * Math.abs(c) + area.depth * Math.abs(s)) / 2;
    const floorHeight = (area.width * Math.abs(s) + area.depth * Math.abs(c)) * up / 2;
    const headroom = rise * maxHeight;
    const margin = Math.min(37, width * 0.074, height * 0.1);
    const scale = Math.max(1, Math.min((width - 2 * margin) / (halfWidth * 2), (height - 2 * margin) / (floorHeight * 2 + headroom)));
    const ox = width / 2, oy = height / 2 + (headroom * scale) / 2;
    return {
      s, c, scale, eye: [s * rise,up,c * rise],
      project([x,y,z]) { return [ox + scale * (c*x - s*z), oy + scale * (up*(s*x + c*z) - rise*y)]; },
      ground(px, py) {
        const h = (px - ox) / scale, d = (py - oy) / (scale * up);
        return { x: c*h + s*d, z: -s*h + c*d };
      }
    };
  }

  function path(ctx, points, close = true) {
    ctx.beginPath();
    ctx.moveTo(...points[0]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(...points[i]);
    if (close) ctx.closePath();
  }
  const corners = (w,d) => [[-w/2,0,-d/2],[w/2,0,-d/2],[w/2,0,d/2],[-w/2,0,d/2]];
  function floor(ctx, cam, width, height, area) {
    ctx.fillStyle = '#eff3f2';
    ctx.fillRect(0,0,width,height);
    const frame = corners(area.width,area.depth).map(cam.project);
    path(ctx, frame);
    ctx.fillStyle = '#fcfdf9';
    ctx.fill();
    ctx.strokeStyle = '#82968b';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    function line(a,b) { path(ctx, [cam.project(a),cam.project(b)], false); ctx.stroke(); }
    const halfX = area.width/2, halfZ = area.depth/2;
    const step = cam.scale < 8 ? 2 : cam.scale < 18 ? 1 : 0.5;
    for (let i = 1-Math.ceil(halfX/step); i*step < halfX; i++) {
      ctx.strokeStyle = i % 2 ? '#e5eae4' : '#cdd8ce';
      ctx.lineWidth = i % 2 ? 0.55 : 0.8;
      line([i*step,0,-halfZ],[i*step,0,halfZ]);
    }
    for (let i = 1-Math.ceil(halfZ/step); i*step < halfZ; i++) {
      ctx.strokeStyle = i % 2 ? '#e5eae4' : '#cdd8ce';
      ctx.lineWidth = i % 2 ? 0.55 : 0.8;
      line([-halfX,0,i*step],[halfX,0,i*step]);
    }
    const signX = cam.s >= 0 ? 1 : -1, signZ = cam.c >= 0 ? 1 : -1;
    function dimension(a,b,label) {
      const start = cam.project(a), end = cam.project(b);
      const dx = end[0] - start[0], dy = end[1] - start[1], length = Math.hypot(dx,dy);
      ctx.font = '600 11px Inter, sans-serif';
      const labelWidth = ctx.measureText(label).width + 7;
      if (length < labelWidth+6) return;
      const nx = -dy / length * 3, ny = dx / length * 3;
      ctx.strokeStyle = '#92a39a';
      ctx.lineWidth = 0.8;
      path(ctx, [start,end], false);
      ctx.stroke();
      for (const [x,y] of [start,end]) {
        path(ctx, [[x-nx,y-ny],[x+nx,y+ny]], false);
        ctx.stroke();
      }
      ctx.save();
      ctx.translate((start[0]+end[0])/2, (start[1]+end[1])/2);
      ctx.rotate(Math.atan2(dy,dx) + (dx < 0 ? Math.PI : 0));
      ctx.fillStyle = '#eff3f2';
      ctx.fillRect(-labelWidth/2,-7,labelWidth,14);
      ctx.fillStyle = '#485f53';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label,0,0);
      ctx.restore();
    }
    const gap = 16/cam.scale;
    const format = new Intl.NumberFormat(document.documentElement.lang);
    dimension([-halfX,0,(halfZ+gap)*signZ],[halfX,0,(halfZ+gap)*signZ],format.format(area.width)+' m');
    dimension([(halfX+gap)*signX,0,-halfZ],[(halfX+gap)*signX,0,halfZ],format.format(area.depth)+' m');
  }

  function instance(item, cam, size) {
    const a = radians(item.rotation || 0), s = Math.sin(a), c = Math.cos(a);
    const mesh = getModel(item);
    const [w,d,h] = size;
    const factors = [w/mesh.span[0],h/mesh.span[1],d/mesh.span[2]];
    const eye = [cam.eye[0]*c + cam.eye[2]*s, cam.eye[1], -cam.eye[0]*s + cam.eye[2]*c];
    function projectMetres([x,y,z]) { return cam.project([item.x + c*x - s*z, y, item.z + s*x + c*z]); }
    return {
      item, size, mesh, projectMetres,
      localEye: eye.map((v,i) => v/factors[i]),
      project(point) { return projectMetres(point.map((v,i) => (v-mesh.centre[i])*factors[i])); },
      light: [c*-0.39 + s*0.52, 0.76, s*0.39 + c*0.52]
    };
  }
  function footprint(ctx, object, selected) {
    const [w,d] = object.size;
    const base = corners(w,d);
    path(ctx, base.map(([x,y,z]) => object.projectMetres([x+0.07,y,z+0.05])));
    ctx.fillStyle = 'rgba(49, 69, 58, 0.11)';
    ctx.fill();
    if (!selected) return;
    const outline = corners(w + 0.16, d + 0.16);
    path(ctx, outline.map(object.projectMetres));
    ctx.fillStyle = 'rgba(129, 199, 80, 0.15)';
    ctx.fill();
    ctx.strokeStyle = '#45842a';
    ctx.lineWidth = 1.3;
    ctx.stroke();
    for (const p of outline) {
      const [x,y] = object.projectMetres(p);
      ctx.fillStyle = '#4d872f';
      ctx.fillRect(x-2,y-2,4,4);
    }
  }
  function printLabel(ctx, label, project) {
    const [a,b,,d] = label.points.map(project);
    if (Math.hypot(b[0]-a[0], b[1]-a[1]) < 8) return;
    ctx.save();
    ctx.clip();
    ctx.font = '900 100px Arial, sans-serif';
    const width = ctx.measureText(label.text).width;
    ctx.transform((b[0]-a[0])/width, (b[1]-a[1])/width, (d[0]-a[0])/72, (d[1]-a[1])/72, ...a);
    ctx.fillStyle = label.colour;
    ctx.fillText(label.text, 0, 72);
    ctx.restore();
  }
  function paintModel(ctx, object, polygons) {
    const { localEye, light, project, mesh } = object;
    const half = unit(unit(localEye).map((v,i) => v + light[i]));
    const paints = new Map();
    function material(face) {
      if (paints.has(face.normal)) return paints.get(face.normal);
      const diffuse = dot(face.normal,light);
      const lightness = 0.69 + 0.32 * Math.max(0,diffuse) + 0.09 * face.normal[1];
      const highlight = 56 * Math.max(0,dot(face.normal,half)) ** 16;
      const colour = face.colour;
      const shade = channel => Math.min(255, Math.round(channel * lightness + highlight));
      const paint = 'rgb(' + [shade(colour >> 16),shade(colour >> 8 & 255),shade(colour & 255)].join(',') + ')';
      paints.set(face.normal,paint);
      return paint;
    }
    function visit(node) {
      if (!node) return;
      const facing = dot(node.n,localEye) > 0;
      visit(facing ? node.back : node.front);
      for (const face of node.flat) {
        if (dot(face.normal,localEye) < 0.0001) continue;
        const points = face.points.map(project);
        path(ctx, points);
        if (face.label) {
          printLabel(ctx, face.label, project);
          continue;
        }
        ctx.fillStyle = ctx.strokeStyle = material(face);
        ctx.fill();
        ctx.lineWidth = 0.4;
        ctx.stroke();
        polygons?.push(points);
      }
      visit(facing ? node.front : node.back);
    }
    visit(mesh.tree);
  }

  // Orthographic projection makes identical models at the same rotation
  // translations of one another. Keep one rendering per visible configuration
  // and reuse its hit polygons when moving or adding copies.
  let layers = new Map();
  function drawObject(ctx, object, cam, nextLayers) {
    const {item, size, projectMetres} = object;
    const base = corners(...size).map(projectMetres);
    if (item.type !== 'kuka' && item.type !== 'keyence') {
      const polygons = [];
      paintModel(ctx, object, polygons);
      return {id:item.id, base, polygons, dx:0, dy:0};
    }
    const ratio = ctx.getTransform().a;
    const key = [window.CellCatalog.key(item),item.rotation,cam.scale,...cam.eye,ratio].join('/');
    let layer = nextLayers.get(key) || layers.get(key);
    const [x,y] = base[0];
    if (!layer) {
      const bounds = base.concat(corners(...size).map(([a,,b]) => projectMetres([a,size[2],b])));
      const xs = bounds.map(p => p[0]), ys = bounds.map(p => p[1]);
      const left = Math.floor(Math.min(...xs))-2, top = Math.floor(Math.min(...ys))-2;
      const bitmap = document.createElement('canvas');
      bitmap.width = Math.ceil((Math.max(...xs)-left+2)*ratio);
      bitmap.height = Math.ceil((Math.max(...ys)-top+2)*ratio);
      const buffer = bitmap.getContext('2d');
      buffer.scale(ratio,ratio);
      buffer.translate(-left,-top);
      buffer.lineJoin = 'round';
      const polygons = [];
      paintModel(buffer, object, polygons);
      layer = {bitmap, polygons, left, top, x, y};
    }
    nextLayers.set(key, layer);
    const dx = x-layer.x, dy = y-layer.y;
    const {bitmap, polygons} = layer;
    ctx.drawImage(bitmap, layer.left+dx, layer.top+dy, bitmap.width/ratio, bitmap.height/ratio);
    return {id:item.id, base, polygons, dx, dy};
  }

  function contains(points, x, y) {
    let inside = false;
    for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
      const [xi,yi] = points[i], [xj,yj] = points[j];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  }
  function surface(canvas) {
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(1,rect.width), height = Math.max(1,rect.height);
    const pixelRatio = canvas.hasAttribute('data-scene') ? Math.min(2,window.devicePixelRatio || 1) : 2;
    const backingWidth = Math.round(width * pixelRatio), backingHeight = Math.round(height * pixelRatio);
    if (canvas.width !== backingWidth) canvas.width = backingWidth;
    if (canvas.height !== backingHeight) canvas.height = backingHeight;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(backingWidth / width,0,0,backingHeight / height,0,0);
    ctx.lineJoin = 'round';
    return {ctx, width, height};
  }
  // Isolated turntable, also used to render the model selectors. Camera
  // assemblies focus on the optics and fixture above the stand.
  function detail(canvas, item, yaw = 24, elevation = 16) {
    const {ctx, width, height} = surface(canvas);
    const size = window.CellCatalog.size(item);
    const [w,d,h] = size;
    const a = radians(yaw), b = radians(elevation);
    const s = Math.sin(a), c = Math.cos(a), up = Math.sin(b), rise = Math.cos(b);
    const cameraHead = item.type === 'keyence';
    const base = cameraHead ? h * 0.49 : 0;
    const extent = Math.hypot(w,d);
    const scale = 0.91 * Math.min(width/extent, height/((h-base)*rise + extent*Math.abs(up)));
    const view = {
      eye: [s*rise, up, c*rise],
      project([x,y,z]) {
        return [width/2 + scale*(c*x-s*z), height/2 + scale*(up*(s*x+c*z) - rise*(y-(h+base)/2))];
      }
    };
    ctx.clearRect(0,0,width,height);
    if (!cameraHead) {
      const [x,y] = view.project([-w*0.19,0,0]);
      ctx.save();
      ctx.translate(x,y);
      ctx.scale(scale*d*0.95, scale*d*(0.2 + Math.abs(up)*0.55));
      const shade = ctx.createRadialGradient(0,0,0,0,0,1);
      shade.addColorStop(0,'#1a263446');
      shade.addColorStop(1,'#1a263400');
      ctx.fillStyle = shade;
      ctx.fillRect(-1,-1,2,2);
      ctx.restore();
    }
    paintModel(ctx, instance({...item, x:0, z:0, rotation:0}, view, size));
  }
  function draw(canvas, items, selectedId, yaw = 35, topView = false, area = { width: 8, depth: 6 }) {
    const {ctx, width, height} = surface(canvas);
    const sizes = items.map(item => window.CellCatalog.size(item));
    const cam = camera(width,height,yaw,topView,area,Math.max(0,...sizes.map(size => size[2])));
    floor(ctx,cam,width,height,area);
    const objects = items.map((item,i) => instance(item, cam, sizes[i]));
    const depth = ({item}) => cam.s * item.x + cam.c * item.z;
    objects.sort((a,b) => depth(a) - depth(b));
    for (const object of objects) footprint(ctx, object, object.item.id === selectedId);
    const nextLayers = new Map();
    const surfaces = objects.map(object => drawObject(ctx, object, cam, nextLayers)).reverse();
    layers = nextLayers;
    function local(clientX,clientY) {
      const current = canvas.getBoundingClientRect();
      return [(clientX - current.left) * width / current.width, (clientY - current.top) * height / current.height];
    }
    return {
      ground(clientX,clientY) { return cam.ground(...local(clientX,clientY)); },
      pick(clientX,clientY) {
        const [x,y] = local(clientX,clientY);
        const hit = surfaces.find(({polygons,dx,dy}) => polygons.some(poly => contains(poly,x-dx,y-dy)));
        return hit?.id ?? surfaces.find(surface => contains(surface.base,x,y))?.id ?? null;
      }
    };
  }
  window.CellScene = { draw, detail };
})();
