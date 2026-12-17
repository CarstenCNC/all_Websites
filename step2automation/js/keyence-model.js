// Illustrative KEYENCE inspection stations. Optical heads and small details
// are enlarged so that they remain distinguishable in a full-cell layout.
window.buildKeyence = function (box, shaft, face, variant, badge) {
  'use strict';
  const overhead = variant === 'vision', sensor = variant === 'sensor';
  const alloy = '#bdc9d4', edge = '#eef4fc', steel = '#8193a5', slot = '#384654';
  const black = '#191f28', graphite = '#343b46', red = '#d7192c', glass = '#173953';
  const x = 0.045, z = overhead ? 0.025 : -0.155;
  const axis = overhead ? 1.32 : 1.145;
  const pin = (x, y, z, radius, length, colour, sides = 10) =>
    shaft([x,y,z], [x,y+length,z], radius, radius, colour, sides);
  function label(x, y, z, width) {
    const h = width * 0.24;
    box(x,y-h/2,z,width,h,0.003,red);
    const left = x - width*0.45, right = x + width*0.45;
    const top = y + h*0.35, bottom = y - h*0.35, front = z + 0.002;
    badge([[left,top,front],[right,top,front],[right,bottom,front],[left,bottom,front]], 'KEYENCE', '#ffffff');
  }
  function post(x, y, z, size, height) {
    box(x,y,z,size,height,size,alloy);
    for (const sign of [-1,1]) {
      box(x,y,z+sign*size/2,size*0.16,height,0.002,slot);
      box(x+sign*size/2,y,z,0.002,height,size*0.16,slot);
    }
  }

  // Anchored pedestal, slotted extrusions, adjustable carriage and cross arm.
  box(0,0,0,0.42,0.026,0.4,slot);
  for (const a of [-0.17,0.17]) for (const b of [-0.16,0.16]) {
    pin(a,0.026,b,0.017,0.012,alloy,6);
  }
  box(0,0.026,0,0.215,0.032,0.215,steel);
  post(0,0.058,0,0.145,0.665);
  box(0,0.723,0,0.32,0.026,0.32,steel);
  box(0,0.749,0,0.545,0.063,0.525,slot);
  box(0,0.812,0,0.56,0.022,0.54,alloy);
  label(0,0.78,0.263,0.19);
  for (const a of [-0.26,0.26]) for (const b of [-0.25,0.25]) {
    pin(a,0.834,b,0.008,0.002,graphite,8);
  }
  box(-0.187,0.834,z,0.136,0.023,0.156,steel);
  const top = overhead ? 1.51 : 1.34;
  post(-0.187,0.857,z,0.071,top-0.857);
  box(-0.187,top,z,0.074,0.01,0.074,graphite);
  box(-0.187,axis-0.06,z,0.095,0.12,0.093,steel);
  box(-0.09,axis-0.027,z,0.112,0.054,0.057,alloy);
  box(-0.09,axis-0.006,z+0.029,0.112,0.012,0.002,slot);
  box(-0.031,axis-0.045,z,0.023,0.09,0.079,slot);
  for (const y of [axis-0.032,axis+0.032]) {
    shaft([-0.187,y,z+0.046],[-0.187,y,z+0.057],0.012,0.012,graphite,6);
  }
  const cable = overhead
    ? [[x,1.431,z],[x,1.475,z],[0.033,1.492,z],[0.008,1.499,z],[-0.085,1.497,z],[-0.119,1.477,z],[-0.132,1.432,z],[-0.146,1.376,z]]
    : [[x,1.009,z],[x,0.976,z],[0.031,0.951,z],[0,0.945,z],[-0.09,0.952,z],[-0.124,0.978,z],[-0.148,1.089,z]];
  for (let i=1; i<cable.length; i++) shaft(cable[i-1],cable[i],0.009,0.009,black,8);

  if (overhead) {
    // CV-X camera with a C-mount lens, focus rings and ring light.
    box(x,1.244,z,0.138,0.148,0.138,graphite);
    box(x,1.392,z,0.142,0.009,0.142,black);
    for (const dx of [-0.055,-0.035,-0.015,0.005,0.025,0.045]) {
      box(x+dx,1.256,z+0.07,0.006,0.129,0.003,black);
    }
    label(x,1.319,z+0.073,0.119);
    box(x+0.07,1.361,z,0.005,0.009,0.045,'#65f693');
    pin(x,1.401,z,0.023,0.016,steel);
    pin(x,1.417,z,0.019,0.025,black);
    // Machined flange on a locating nest.
    box(x,0.834,z,0.288,0.031,0.275,graphite);
    pin(x,0.865,z,0.112,0.022,steel,20);
    pin(x,0.887,z,0.108,0.013,edge,20);
    pin(x,0.9,z,0.065,0.034,alloy,20);
    pin(x,0.934,z,0.048,0.001,slot,20);
    for (let i=0; i<6; i++) {
      const a = i*Math.PI/3;
      pin(x+Math.cos(a)*0.086,0.9,z+Math.sin(a)*0.086,0.01,0.001,slot,8);
    }
    // Keep the many coaxial surfaces together to limit BSP fragmentation.
    for (const [y,r,h,colour] of [
      [1.223,0.06,0.021,black], [1.212,0.053,0.011,steel],
      [1.161,0.048,0.051,graphite], [1.148,0.052,0.013,black],
      [1.142,0.049,0.006,alloy], [1.104,0.047,0.038,black],
      [1.081,0.082,0.023,graphite], [1.07,0.079,0.011,'#dcfaff'],
      [1.066,0.041,0.004,black], [1.064,0.032,0.002,glass]
    ]) pin(x,y,z,r,h,colour,20);
    for (const dx of [-0.054,0.054]) for (const dz of [-0.054,0.054]) {
      pin(x+dx,1.401,z+dz,0.006,0.002,steel,6);
    }
    return;
  }

  // IV3 and SR-X heads pivot on the side mount towards the sample.
  const angle = 18 * Math.PI / 180, c = Math.cos(angle), s = Math.sin(angle);
  const world = (u,v,w) => [x+u,axis+c*v-s*w,z+s*v+c*w];
  const width = sensor ? 0.146 : 0.122;
  const h = 0.111, d = 0.047, hw = width/2;
  function panel(u,v,w,a,b,colour) {
    face([world(u-a/2,v-b/2,w),world(u+a/2,v-b/2,w),
      world(u+a/2,v+b/2,w),world(u-a/2,v+b/2,w)],colour,[0,-s,c]);
  }
  function optic(u,v,w,r,length,colour) {
    shaft(world(u,v,w),world(u,v,w+length),r,r,colour,16);
  }
  const corners = [[-hw,-h],[hw,-h],[hw,h],[-hw,h]];
  for (let i=0; i<4; i++) {
    const [u,v] = corners[i], [u2,v2] = corners[(i+1)%4];
    face([world(u,v,-d),world(u2,v2,-d),world(u2,v2,d),world(u,v,d)],
      graphite,[u+u2,c*(v+v2),s*(v+v2)]);
  }
  face(corners.map(([u,v]) => world(u,v,-d)),black,[0,s,-c]);
  panel(0,0,d,width,2*h,black);
  panel(0,0,d+0.001,width-0.012,2*h-0.012,graphite);
  panel(0,0.096,d+0.002,0.055,0.006,'#70ffaf');
  for (const u of [0.015-hw,hw-0.015]) for (const v of [-0.094,0.094]) {
    shaft(world(u,v,d+0.001),world(u,v,d+0.003),0.005,0.005,steel,6);
  }
  shaft(world(0,-h,0),[x,1.004,z],0.02,0.015,steel);
  if (sensor) {
    optic(0,0.024,d+0.001,0.066,0.019,black);
    optic(0,0.024,d+0.02,0.022,0.005,steel);
    optic(0,0.024,d+0.025,0.016,0.003,glass);
    for (const u of [-0.032,0.032]) for (const v of [-0.008,0.056]) {
      optic(u,v,d+0.02,0.016,0.003,edge);
      optic(u,v,d+0.023,0.009,0.001,'#a8c9de');
    }
    face([world(hw,-0.09,-0.025),world(hw,0.09,-0.025),
      world(hw,0.09,-0.017),world(hw,-0.09,-0.017)]
      .map(([a,b,c]) => [a+0.001,b,c]),red,[1,0,0]);
  } else {
    panel(0,0.04,d+0.002,0.099,0.09,'#162a38');
    panel(0,-0.044,d+0.002,0.094,0.065,'#c7e3ef');
    optic(0,0.024,d+0.002,0.021,0.004,black);
    optic(0,0.024,d+0.006,0.015,0.002,glass);
    for (const u of [-0.031,0.031]) {
      optic(u,0.063,d+0.002,0.013,0.002,edge);
      optic(u,0.019,d+0.002,0.009,0.002,'#b94642');
    }
  }
  optic(-0.005,0.029,d+(sensor ? 0.028 : 0.008),0.004,0.001,'#89b9dd');
  const y = sensor ? -0.067 : -0.091;
  panel(0,y,d+0.003,0.085,0.021,red);
  badge([world(-0.039,y+0.008,d+0.004),world(0.039,y+0.008,d+0.004),
    world(0.039,y-0.008,d+0.004),world(-0.039,y-0.008,d+0.004)],'KEYENCE','#ffffff');
  box(x,0.834,0.15,0.232,0.026,0.178,slot);
  if (sensor) {
    box(x,0.86,0.15,0.16,0.175,0.085,alloy);
    box(x,1.035,0.15,0.124,0.018,0.062,graphite);
    for (const a of [-0.047,0,0.047]) {
      pin(x+a,1.053,0.15,0.012,0.026,steel);
      box(x+a,0.881,0.193,0.019,0.13,0.006,steel);
    }
  } else {
    box(x,0.86,0.15,0.185,0.199,0.154,'#d7ad76');
    box(x,1.059,0.15,0.033,0.002,0.154,'#b48752');
    for (const sign of [-1,1]) {
      box(x,0.945,0.15+sign*0.078,0.136,0.074,0.002,edge);
      for (let i=0; i<11; i++) {
        box(x-0.053+i*0.01,0.957,0.15+sign*0.08,i%3 ? 0.003 : 0.007,0.05,0.002,black);
      }
    }
  }
};
