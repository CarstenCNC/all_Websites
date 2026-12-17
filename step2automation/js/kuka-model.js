(() => {
  'use strict';

  // Illustrative poses for the cell planner, not installation or reach data.
  const poses = {
    agilus:    { shoulder: [0.08,0.50], elbow: [-0.10,1.31], wrist: [0.77,1.10], gauge: 0.73 },
    cybertech: { shoulder: [0.12,0.54], elbow: [-0.26,1.53], wrist: [0.92,1.34], gauge: 0.92 },
    quantec:   { shoulder: [0.21,0.62], elbow: [-0.24,1.68], wrist: [1.12,1.39], gauge: 1.18 }
  };
  const orange = '#ff710d', bevel = '#ff8930', rim = '#db5405', black = '#191f27';
  const drive = '#343c46', gunmetal = '#526171', alloy = '#acbbc9', chrome = '#e5eef5';

  window.buildKuka = function (box, shaft, face, variant, badge) {
    const { shoulder, elbow, wrist, gauge: g } = poses[variant];
    const cylinder = (x, y1, y2, r1, r2, colour, sides = 20) =>
      shaft([x,y1,0], [x,y2,0], r1,r2,colour,sides);
    const pin = ([x,y], z1, z2, radius, colour, sides = 20) =>
      shaft([x,y,z1], [x,y,z2], radius,radius,colour,sides);

    // A cast link with a tapered, chamfered section. Local X follows the link,
    // Y runs across its side panel and Z points along the bearing axis.
    function link([x,y], [u,v], r0, r1, depth, labelled = false) {
      const length = Math.hypot(u-x,v-y);
      const point = (t,h,z) => [
        x + (u-x)*t - (v-y)*h/length, y + (v-y)*t + (u-x)*h/length, z
      ];
      const section = [[1,.60],[.72,1],[-.72,1],[-1,.60],[-1,-.60],[-.72,-1],[.72,-1],[1,-.60]];
      // Keep the bevel width constant along the taper so every quad is planar.
      const ring = (t,r) => section.map(([h,z]) =>
        point(t, Math.sign(h) * (r - (1-Math.abs(h))*r1), z*depth));
      const a = ring(0,r0), b = ring(1,r1);
      face(a,rim,[x-u,y-v,0]);
      face(b,rim,[u-x,v-y,0]);
      const colours = [bevel,orange,rim,orange,rim,orange,bevel,orange];
      a.forEach((start, i) => {
        const j = (i+1) % a.length;
        const end = a[j], center = point(0,0,0);
        const out = start.map((value,k) => value + end[k] - 2*center[k]);
        face([start,end,b[j],b[i]],colours[i],out);
      });
      if (labelled) for (const side of [-1,1]) {
        const z = side * (depth + 0.001);
        const l = side === 1 ? 0.27 : 0.81, r = 1.08-l;
        const h = Math.min(0.08*g, length * 0.074);
        badge([point(l,h,z),point(r,h,z),point(r,-h,z),point(l,-h,z)],'KUKA','#14171b');
      }
    }

    function bearing(center, radius, depth, motorSide) {
      pin(center,-depth,depth,radius,orange,24);
      for (const side of [-1,1]) {
        const z = depth * side;
        const ring = (from,to,r,colour) => pin(center,z*(1+from),z*(1+to),radius*r,colour);
        ring(0,.045,.90,rim);
        ring(.045,.11,.84,black);
        if (side === motorSide) {
          ring(.11,.40,.73,drive);
          ring(.40,.46,.65,black);
          ring(.46,.48,.40,gunmetal);
        } else {
          ring(.11,.17,.79,orange);
          ring(.17,.18,.45,rim);
          ring(.18,.20,.43,bevel);
          ring(.20,.22,.40,orange);
          for (let i=0; i<6; i++) {
            const a = Math.PI*i/3;
            const pos = [center[0]+radius*.62*Math.cos(a),center[1]+radius*.62*Math.sin(a)];
            pin(pos,z*1.17,z*1.21,.062*radius,black,6);
          }
        }
      }
    }

    // Anchor plate, rotary table, swivel column and shoulder casting.
    const foot = 0.64*g;
    box(0,0,0,foot,.052*g,foot,drive);
    for (const x of [-.26,.26]) for (const z of [-.26,.26]) {
      shaft([x*g,.052*g,z*g],[x*g,.080*g,z*g],.028*g,.028*g,alloy,6);
    }
    cylinder(0,.052*g,.145*g,.31*g,.29*g,black,24);
    cylinder(0,.145*g,.174*g,.29*g,.29*g,gunmetal,24);
    cylinder(0,.174*g,.212*g,.30*g,.30*g,rim,24);
    cylinder(0,.212*g,.345*g,.30*g,.236*g,orange,24);
    link([0,.27*g],shoulder,.214*g,.19*g,.18*g);
    bearing(shoulder,.227*g,.193*g,-1);

    // Upper arm and the balance cylinder on the heavy frame.
    link(shoulder,elbow,.177*g,.143*g,.145*g);
    // Service cover on the outside of the upper arm.
    const upper = (t,h,z) => {
      const dx = elbow[0]-shoulder[0], dy = elbow[1]-shoulder[1];
      const normalOffset = h*g/Math.hypot(dx,dy);
      return [shoulder[0]+dx*t-dy*normalOffset,shoulder[1]+dy*t+dx*normalOffset,z*g];
    };
    const cover = (a,b,h,z,colour) => face(
      [upper(a,h,z),upper(a,-h,z),upper(b,-h,z),upper(b,h,z)],colour,[0,0,1]);
    cover(.33,.74,.087,.146,rim);
    cover(.34,.73,.081,.147,orange);
    cover(.40,.48,.052,.148,black);
    cover(.405,.445,.046,.149,'#ffd44a');
    for (const t of [.35,.72]) for (const h of [-.062,.062]) {
      pin(upper(t,h,0),.147*g,.155*g,.009*g,drive,6);
    }
    if (variant === 'quantec') {
      const piston = [-.34,.40,-.05], collar = [-.51,1.02,-.05];
      pin(piston,-.18,.08,.113,drive);
      shaft(piston,collar,.095,.095,gunmetal);
      shaft(collar,[elbow[0]-.12,elbow[1],-.05],.047,.047,chrome);
      link([-.05,.36],piston,.09,.09,.086);
    }
    bearing(elbow,.184*g,.165*g,1);

    // Forearm, fourth axis barrel and wrist.
    const [ex,ey] = elbow, [wx,wy] = wrist;
    const along = (t,h = 0,z = 0) => [ex+(wx-ex)*t,ey+(wy-ey)*t+h*g,z*g];
    const barrel = (start,end,r0,r1,colour) => shaft(along(start),along(end),r0*g,r1*g,colour,16);
    link(elbow,along(.75),.173*g,.134*g,.143*g,true);
    barrel(.74,.77,.154,.154,rim);
    barrel(.77,.87,.151,.117,orange);
    barrel(.87,.90,.117,.117,black);
    barrel(.90,1,.115,.096,orange);
    pin(wrist,-.122*g,.122*g,.118*g,orange);
    for (const side of [-1,1]) {
      pin(wrist,side*.122*g,side*.13*g,.079*g,drive,16);
      pin(wrist,side*.13*g,side*.14*g,.052*g,orange,12);
    }
    // Routed cable loom with enough slack for the wrist to turn.
    const loom = [
      [shoulder[0]-.20*g,shoulder[1],.10*g],
      [ex-.21*g,ey-.13*g,.10*g], along(-.17,.06,.10),along(-.11,.20,.10),
      along(.01,.27,.10),along(.18,.26,.10),along(.35,.20,.10),
      along(.58,.195,.10),along(.70,.205,.12),along(.82,.18,.16),
      along(.93,.11,.18),along(1,.02,.18),along(1,-.07,.15),along(1,-.13,.08)
    ];
    for (let i=1;i<loom.length;i++) {
      const a = loom[i-1], b = loom[i];
      const extend = (start,end) => start.map((value,k) => value+.06*(value-end[k]));
      shaft(extend(a,b),extend(b,a),.031*g,.031*g,black,8);
    }
    for (const t of [.35,.58]) {
      const [x,y,z] = along(t,.125,.095);
      box(x,y,z,.05*g,.11*g,.084*g,gunmetal);
    }

    // Axis six, tool changer, linear slide and two opposing gripper jaws.
    const flange = (top,bottom,r,colour) => cylinder(wx,wy-top*g,wy-bottom*g,r*g,r*g,colour,16);
    flange(.055,.15,.106,orange);
    flange(.15,.193,.105,black);
    flange(.193,.221,.092,chrome);
    flange(.221,.258,.115,drive);
    const tool = (x,y,z,w,h,d,colour) => box(wx+x*g,wy-y*g,z*g,w*g,h*g,d*g,colour);
    tool(0,.35,0,.33,.092,.182,alloy);
    tool(0,.372,0,.31,.022,.146,black);
    tool(0,.315,.092,.146,.039,.009,gunmetal);
    for (const side of [-1,1]) {
      tool(side*.114,.415,0,.084,.043,.115,gunmetal);
      tool(side*.136,.548,0,.046,.133,.094,alloy);
      tool(side*.115,.557,0,.076,.068,.103,drive);
      tool(side*.075,.557,0,.012,.050,.090,black);
    }
  };
})();
