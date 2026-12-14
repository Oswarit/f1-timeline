// A single lit WebGL mesh. Local, illustrative scenery; telemetry-derived centreline.
window.F1Model2026=function(host,id){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const canvas=document.createElement('canvas'), panel=document.createElement('div');
  const gl=canvas.getContext('webgl',{antialias:true,preserveDrawingBuffer:true});
  if(!gl)return;
  let frame=0, angle=-8, dead=false;
  function clean(){
    if(dead)return;
    dead=true;
    cancelAnimationFrame(frame);
    panel.remove();
    host.classList.remove('yas-live');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  }
  canvas.addEventListener('webglcontextlost',clean,{once:true});
  try{
    const verts=[];
    function tri(a,b,c,rgb,k=1){
      for(const p of [a,b,c])verts.push(...p,(rgb>>16)*k/255,((rgb>>8)&255)*k/255,(rgb&255)*k/255);
    }
    function quad(a,b,c,d,rgb,k=1){tri(a,b,c,rgb,k);tri(a,c,d,rgb,k)}
    function slab(pts,z,h,top,side=top){
      const corners=pts.map(([x,y])=>[x,y,z+h]);
      corners.forEach((a,i)=>{
        const b=corners[(i+1)%pts.length];
        if(i>0&&i<pts.length-1)tri(corners[0],a,b,top);
        if(h){
          const dx=b[0]-a[0],dy=b[1]-a[1];
          quad(a,b,[b[0],b[1],z],[a[0],a[1],z],side,.54+.32*(.7*dx-.6*dy)/(Math.hypot(dx,dy)||1));
        }
      });
    }
    function block(x,y,z,w,d,h,colour,t=0,side=colour){
      const c=Math.cos(t),s=Math.sin(t);
      slab([[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>
        [x+(w*u*c-d*v*s)/2,y+(w*u*s+d*v*c)/2]),z,h,colour,side);
    }
    const path=host.querySelector('#yas-lap'),length=path.getTotalLength(),line=[],count=520,phi=110*Math.PI/180;
    if(!(length>0))throw Error('Missing track');
    for(let i=0;i<count;i++){
      const p=path.getPointAtLength(i*length/count),x=p.x-250,y=p.y-246;
      line.push([20+x*Math.cos(phi)-y*Math.sin(phi),25+x*Math.sin(phi)+y*Math.cos(phi)]);
    }
    function ribbon(width,z,top,side){
      const pairs=line.map(([x,y],i)=>{
        const a=line[(i+count-1)%count],b=line[(i+1)%count],norm=width/Math.hypot(b[0]-a[0],b[1]-a[1]);
        const u=(b[1]-a[1])*norm,v=(a[0]-b[0])*norm;
        return [[x-u,y-v,z+height[i]],[x+u,y+v,z+height[i]]];
      });
      pairs.forEach(([a,b],i)=>{
        const [c,d]=pairs[(i+1)%count];
        quad(a,b,d,c,typeof top==='function'?top(i):top);
        if(side)for(const [p,q] of [[a,c],[b,d]])quad(p,q,[q[0],q[1],0],[p[0],p[1],0],side);
      });
    }
    // Warm pools along the pit wall, cool grazing light elsewhere. All scenery
    // is schematic. The centreline is unchanged; widths enlarged for readability.
    const lamps=[], instances=[];
    function onRoute(i,offset=0){
      const [x,y]=line[(i+count)%count],[u,v]=line[(i+1+count)%count],a=Math.atan2(v-y,u-x);
      return [x+offset*Math.sin(a),y-offset*Math.cos(a),a];
    }
    function strip(x,y,X,Y,z,w,h,color){
      block((x+X)/2,(y+Y)/2,z,Math.hypot(X-x,Y-y),w,h,color,Math.atan2(Y-y,X-x));
    }
    function add(id,x,y,z,t=0,h=1){instances.push([id,x,y,z,t,h])}
    const height=Array(count).fill(0);
    let island,tags;
    let focusGlow=[-122,58],pitGlow=[12,0];
    if(id==='yas_marina'){
    island=[[-277,26],[-219,-53],[-96,-122],[0,-142],[67,-120],[260,34],[274,78],[247,143],[121,139],[-207,106],[-267,78]];
    slab(island,-26,10,0x243450,0x213553);
    slab(island,-16,1.8,0x9fdfff,0x57b9ff);
    slab(island,-14.2,14.2,0x16243c,0x314866);
    const quay=[[-183,26],[-151,-9],[-124,-9],[-115,21],[-51,38],[-46,67],[-67,99],[-177,91],[-207,74]];
    slab(quay,.12,0,0x007799);
    slab([[-177,33],[-151,-4],[-131,-4],[-120,25],[-57,43],[-55,66],[-72,91],[-172,86],[-196,71]],.2,0,0x004763);
    quay.forEach(([x,y],i)=>{
      const [u,v]=quay[(i+1)%quay.length];
      strip(x,y,u,v,.3,3,1.2,0x667089);strip(x,y,u,v,1.51,.85,.2,0xffd5a5);
    });
    let seed=947;
    function noise(){seed=(seed*16807)%2147483647;return seed/2147483647}
    for(let i=0;i<110;i++){
      const x=-171+noise()*100,y=39+noise()*44;
      block(x,y,.23,1+noise()*7,.4+noise()*.55,0,i%5?0x0d738c:0x50acb2,.08);
    }
    for(let i=0;i<8;i++){
      const x=-166+i*13;
      block(x,63,.35,1.7,30,.8,0xc3ac91,.13);
      for(let j=0;j<2;j++){
        if((j+2*i)%5===0)continue;
        const y=54+j*14, d=8+noise()*5;

        add('Boat',x+5,y,.5,.13);
      }
    }
    block(-123,78,1,117,3,1.2,0xeed4b4,.06);
    // Harbour promenade and small pavilion canopies
    function palm(x,y){
      const h=7+noise()*5;
      block(x,y,.2,1.2,1.2,h,0x9a7351);
      for(let m=0;m<7;m++){
        const t=m*6.28/7,dx=Math.sin(t),dy=Math.cos(t);
        tri([x,y,h+2],[x+dx*6,y+dy*6,h-1],[x+dx*3+dy*1.9,y+dy*3-dx*1.9,h+1],m%2?0x48a794:0x23756b);
      }
    }
    for(let i=0;i<10;i++)palm(-181+i*14,94+i*.8);
    for(let i=0;i<6;i++)palm(50+i*15,112+1.5*i);
    for(let i=0;i<7;i++)palm(-113+i*13,-103-i*1.8);
    
    function stand(x,y,a,n,tall){
      for(let j=0;j<n;j++){
        const u=(j-(n-1)/2)*12;
        add(j%3===0?'Coral':'Azure',x+u*Math.cos(a),y+u*Math.sin(a),.22,a,tall?1:.76);
      }
    }
    stand(-41,3,-1.365,7,true);
    stand(96,30,.65,6,false);
    stand(-177,-50,-.59,6,true);
    stand(148,109,3.43,6,false);
    // Runoff aprons, service paths and blue lane markings.
    for(const [x,y,a,l] of [[-219,32,-.8,55],[222,91,.38,45],[-20,-106,-.2,38],[21,91,.1,65],[-93,5,.24,42]]){
      block(x,y,.24,l,24,.13,0x087698,a);
      for(let j=0;j<7;j++){
        const d=(j-3)*l/8;
        block(x+Math.cos(a)*d,y+Math.sin(a)*d,.41,2,21,0,0x58b2bf,a+.18);
      }
    }
    for(const [x,y,u,v] of [[-218,-34,-85,-115],[-85,-115,-12,-128],[45,-100,236,48],[245,119,35,102],[-170,99,75,120],[12,-42,182,89],[-50,33,-144,-7]]){
      strip(x,y,u,v,.48,5,0,0x344c64);
      strip(x,y,u,v,.5,.75,0,0x7d8c99);
    }

    for(let j=0;j<9;j++)add('Pit',28-j*1.95,-41+9.3*j,.55,1.778);
    for(let j=0;j<8;j++)add('Pavilion',-157+12*j,88+.7*j,.3,.06);
    add('Control',55,45,.45,.4);
    const pit=[[6,-57],[15,-37],[-3,51],[-20,71]];
    for(let i=1;i<pit.length;i++){
      strip(...pit[i-1],...pit[i],1,8,1,0xe2f7ff);
      strip(...pit[i-1],...pit[i],2.1,6,0,0x1c4866);
      strip(...pit[i-1],...pit[i],2.2,.9,0,0xf9ae4a);
    }
    ribbon(11,1,0x137789);ribbon(8.7,2,0x0b1628,0x172b47);
    ribbon(7.6,3,i=>i<130?0xff8052:i<325?0x69daff:0x40e1ca,0x0885ab);
    ribbon(6.5,3.16,0x121e32);
    ribbon(5.5,3.31,i=>Math.floor(i/2)%2?0xee3d31:0xfff0dc);
    ribbon(4.4,3.46,0xfff8d7);ribbon(3.65,3.58,0x354356);
    ribbon(2.1,3.63,0x414d5d);
    for(let j=0;j<count;j+=3){
      const [x,y,a]=onRoute(j,9.3);
      block(x,y,1.05,5,.65,1.15,0x82c4d2,a);
    }
    for(let i=0;i<13;i++){
      const [x,y,a]=onRoute(-i-1,i%2?2:-2);
      block(x,y,3.72,1.1,3,.12,0xf6f0dc,a);
    }
    for(let j=0;j<6;j++)for(let i=0;i<2;i++){
      block(-9+j*2,-18+i*2,3.86,2,2,.2,(i+j)%2?0x141b27:0xffffff);
    }
    for(let i=9;i<count;i+=16){
      const [X,Y,a]=onRoute(i,12);
      const h=i%3?16:21;

      add('Mast',X,Y,0,a,h/18);
      if(i%32===9)lamps.push([X,Y,h+2.9]);
    }
    for(const x of [-14,6])block(x,-18,0,1.7,2,14,0xb2c2d5);
    block(-4,-18,14,22,3,4,0xff593f);
    for(let i=0;i<5;i++)block(-8+i*2,-16,15,1.3,1.3,1.5,0xfff9d9);

    host.dataset.landmark='ГАВАНЬ';host.dataset.detailTriangles=String(verts.length/18);
    }else buildCircuit();
    // Place the longest axis across the viewer, without distorting the path.
    // The thin relief is sampled from the OpenF1 height profile. Architectural
    // elements are schematic and kept clear of the track by a distance test.
    // Each entry is an art direction, not a survey of the venue. Anchors are
    // local composition coordinates in the fitted miniature, never GPS data.
    function scenery(taken){
      const sites={
        albert_park:['АЛЬБЕРТ-ПАРК',49,-29,1,0x13afbb],americas:['БАШНЯ',-188,-5,.93,0xee443a],
        shanghai:['НАВЕСЫ',-14,4,.86,0xe4494f],suzuka:['КОЛЕСО',-51,-47,.86,0xfc745f],
        miami:['СТАДИОН',-105,37,1,0x26cad8],villeneuve:['БИОСФЕРА',-55,-16,.92,0xff4846],
        monaco:['ПОРТ ЭРКЮЛЬ',-66,51,.93,0xe99e64],catalunya:['ПАНОРАМА',0,8,.91,0xf39221],
        red_bull_ring:['АЛЬПЫ',-55,-35,1,0x54b8ed], silverstone:['THE WING',-78,-4,1,0x85e2bc],
        spa:['АРДЕННЫ',29,25,.89,0xe7be38],hungaroring:['ПАДДОК',10,20,1,0xe66a54],
        zandvoort:['ДЮНЫ',-25,-85,.73,0xff7722],monza:['ОВАЛ',34,35,.96,0xf0494c],
        madring:['IFEMA',120,25,1,0xf0963c],baku:['БАШНИ ОГНЯ',-166,35,.86,0x5bcadb],
        sepang:['ЛЕПЕСТКИ',-63,-46,.96,0x68d9c7],marina_bay:['MARINA BAY',-51,-87,.88,0x995dda],
        rodriguez:['ФОРУМ',-89,11,1,0x36b898],interlagos:['ОЗЁРА',-44,40,1,0xb6cf3c],
        vegas:['СФЕРА',18,-12,1.15,0xfa4cac],losail:['ПРОЖЕКТОРЫ',-17,-57,1,0x9c6cdc]
      };
      if(!sites[id])return;
      const [name,X,Y,K,ink]=sites[id], start=verts.length;
      const tau=Math.PI*2,white=0xfef1ca,steel=0x9baec3,dark=0x10213e,glass=0x296185,teal=0x45dee0;
      const p=(u,v,w=0)=>[X+K*u,Y+K*v,w*K+.23];
      function box(u,v,w,l,d,h,col,t=0){block(...p(u,v,w),l*K,d*K,h*K,col,t)}
      function bar(a,b,r,col){
        const [x,y,z]=p(...a),[u,v,w]=p(...b),dx=u-x,dy=v-y,dz=w-z;
        const L=Math.hypot(dx,dy,dz)||1,D=Math.hypot(dx,dy),nx=D?-dy/D:1,ny=D?dx/D:0;
        function ring(i){
          const c=Math.cos(i*tau/5)*r*K,s=Math.sin(i*tau/5)*r*K;
          return [nx*c+ny*dz*s/L,ny*c-nx*dz*s/L,-D*s/L];
        }
        const V=(i,j)=>ring(i).map((delta,n)=>delta+(j?[u,v,w]:[x,y,z])[n]);
        for(let i=0;i<5;i++)quad(V(i,0),V(i,1),V(i+1,1),V(i+1,0),col,.7+i*.07);
      }
      function ring(u,v,h,w,d,col,r=0,q=44){
        const P=i=>[u+w*Math.cos(i*tau/q),v+d*Math.sin(i*tau/q),h];
        if(!r)slab(Array.from({length:q},(_,i)=>p(...P(i))),.23+K*h,0,col);
        else for(let i=0;i<q;i++)bar(P(i),P(i+1),r,col);
      }
      function pool(u,v,w,d){
        ring(u,v,.17,w+2,d+2,0x76a8a6);ring(u,v,.25,w,d,0x116c89);ring(u,v,.32,w*.93,d*.87,0x094268);
        for(let i=1;i<=38;i++)box(u+Math.cos(i*17)*w*.68,v+d*Math.sin(i*37)*.59,.4,2+i%9,.45,.09,i%4?0x1d7e99:0x6ab8bd,.06);
      }
      function grove(u,v,h=12){
        for(let a=0;a<3;a++)for(let i=0;i<7;i++){
          const Q=j=>p(u+(4-a)*Math.cos(j*tau/7),v+(4-a)*Math.sin(j*tau/7),1+a*h*.2);
          tri(Q(i),Q(i+1),p(u,v,(.55+a*.23)*h),i%2?0x228976:0x125548);
        }
      }
      function glasshouse(u,v,w,d,h,col=ink){
        box(u,v,0,w,d,h,glass);box(u,v,h,w+1,d+1,1.2,col);
        for(let j=2;j<h;j+=3)box(u,v,j,w+.4,d+.45,.66,j%2?steel:dark);
        for(let j=-w/2;j<=w/2;j+=4)box(u+j,v,0,.4,d+.7,h,steel);
        box(u,v,h+1,w*.6,d*.45,2,dark);
      }
      function peaks(snow){
        for(let j=-4;j<=4;j++){
          const x=j*10,y=Math.sin(j*4)*6,z=(snow?24:12)+Math.cos(j*2.7)*11+10;
          for(let k=0;k<8;k++){
            const Q=(n,m)=>p(x+Math.cos(n*tau/8)*m*18,y+Math.sin(n*tau/8)*m*15,z*(1-m));
            quad(Q(k,1),Q(k+1,1),Q(k+1,.32),Q(k,.32),[0x426383,0x557494,0x324d66,0x496a6b][k%4]);
            tri(Q(k,.32),Q(k+1,.32),p(x,y,z),snow?(k%2?white:0xb1e1f6):0x466960);
          }
          grove(x,16+Math.sin(j)*4,10+j%3);
        }
      }
      function arena(rooftop){
        const q=40;
        for(let i=0;i<q;i++){
          const a=tau*i/q,x=39*Math.cos(a),y=25*Math.sin(a),t=Math.atan2(25*Math.cos(a),-39*Math.sin(a));
          if(!rooftop&&Math.abs(i-10)<4)continue;
          box(x,y,0,7,8,14,glass,t);
          box(x,y,14,7,9,1,white,t);
          for(let k=0;k<7;k++)box(x*(.59+.049*k),y*(.59+.049*k),1+k*1.72,6.1,3.8,1.85,[ink,white,ink,0xf75d55][(i+k)%4],t);
          if(rooftop)box(x*.87,y*.87,16,6.3,18,1.8,0xe2e9fa,t);
          if(!(i%4))bar([x,y,0],[x,y,19],.83,white);
        }
        if(rooftop){
          box(0,0,.2,46,22,.55,0x279274);
          for(let u=-18;u<=18;u+=6)box(u,0,.81,.45,21,.14,white);
          for(const x of [-36,36])for(const y of [-20,20]){
            bar([x,y,0],[x,y,31],1.3,white);
            bar([x,y,31],[x*.65,y*.55,17],.48,steel);
          }
        }else{
          box(0,0,.25,28,12,.5,0x384055);
          for(let i=0;i<4;i++)box(0,-5+i*3,.83,26,.64,.1,[0x39c184,white,0xfa4f57,ink][i]);
        }
      }
      function sphere(solid){
        const n=32,b=14,r=solid?32:27;
        function V(i,j){
          const a=(j/b-.5)*Math.PI,d=(i+.5*(j%2))*tau/n;
          return [r*Math.cos(a)*Math.cos(d),r*Math.cos(a)*Math.sin(d),r*(.78+Math.sin(a))];
        }
        ring(0,0,1.5,r+5,r+5,solid?ink:teal,1.65);
        for(let j=3;j<b;j++)for(let i=0;i<n;i++){
          const v=V(i,j),w=V(i+1,j),u=V(i,j+1);
          if(solid){
            const pal=[0x132373,0x383099,0x863cc9,0xdf438d,0xff8653,0xffd065,0xfc6095,0x7d37cb,0x2c3480];
            quad(p(...v),p(...w),p(...V(i+1,j+1)),p(...u),pal[Math.round(4+4*Math.sin(j*.77+Math.sin(i*tau/16)*1.6))]);
            if(j%2===0)bar(v,w,.24,0x29315a);
          }else{
            bar(v,w,.38,white);bar(v,u,.38,steel);bar(v,V(i+(j%2?1:-1),j+1),.31,teal);
          }
        }
      }
      function fan(x,y,h,r,flip){
        bar([x,y,0],[x,y,h],1.25,steel);
        const V=i=>[x+r*Math.cos(i*tau/12),y+r*Math.sin(i*tau/12),h+(i%2?4:7)];
        for(let j=0;j<12;j++){
          tri(p(x,y,h),p(...V(j)),p(...V(j+1)),(j+flip)%2?white:ink);
          bar([x,y,h],V(j),.3,steel);
        }
      }
      let z=22,r=48;
      switch(id){
        case 'albert_park':
          pool(0,0,70,26);
          for(let k=-4;k<=4;k++){grove(14*k,-29,10+Math.cos(k)*5);if(k%2===0)add('Boat',X+k*10,Y,1,.95)}
          box(-33,13,.4,34,2,1.5,white);box(-49,15,.4,4,13,1.5,steel);z=1;r=69;break;
        case 'americas':
          for(const y of [-4,4]){
            for(const x of [-9,9])bar([x*2,y,0],[x*.4,y,57],1.26,white);
            for(let j=0;j<7;j++)bar([(-1)**j*(17-1.6*j),y,j*8],[(-1)**(j+1)*(15-1.6*j),y,(j+1)*8],.85,steel);
          }
          box(0,0,54,24,16,3,glass);box(0,0,58,27,17,1,white);
          for(let i=-6;i<=6;i++){
            const V=j=>[19-8*Math.sin(j*.23)-j*1.55,i*1.17,4+62*Math.sin(j*Math.PI/28)];
            for(let j=0;j<20;j++)bar(V(j),V(j+1),.69,ink);
          }
          z=65;r=25;break;
        case 'shanghai':
          for(let j=-2;j<=2;j++){
            const y=j*16;
            for(let k=0;k<8;k++)box(2*k,y,0,2.1,15.5,k+1,k%2?ink:0x465775);
            fan(12,y,21,10,j+2);
          }
          glasshouse(-7,1,10,75,10,white);z=28;r=44;break;
        case 'suzuka':{
          const V=j=>[Math.cos(j*tau/32)*28,0,32+Math.sin(j*tau/32)*28];
          for(let j=0;j<32;j++){
            bar(V(j),V(j+1),1.2,white);bar([0,0,32],V(j),.42,ink);
            if(j%2===0){const [x,y,h]=V(j);box(x,y,h-3,4,4,4,j%4?0x44d5fc:ink)}
          }
          for(const s of [-1,1])for(const t of [-1,1])bar([14*s,6*t,0],[0,0,32],1.2,white);
          box(0,0,30,6,9,6,ink);z=48;r=34;break;
        }
        case 'miami':arena(true);break;
        case 'rodriguez':arena(false);break;
        case 'villeneuve':sphere(false);z=43;break;
        case 'vegas':sphere(true);z=52;break;
        case 'monaco':
          pool(0,0,79,26);
          for(let i=-2;i<=2;i++){
            box(i*23,2,1,2.8,33,1.2,white,.14);
            for(const sign of [-1,1])add('Boat',X+K*(i*23+sign*6),Y+K*sign*6,1,.14);
          }
          for(let j=-3;j<=3;j++)glasshouse(j*20,-29,17,9,10+10*Math.abs(Math.sin(j*12.69)),j%2?white:ink);
          z=5;r=77;break;
        case 'baku':
          for(let j=-1;j<=1;j++){
            for(let k=0;k<18;k++){
              const d=1-k/22,a=j*22+7*Math.sin(k*.23+j),h=2.7-Math.abs(j)*.57;
              box(a,j*j*8,h*k,18*d,13*d,h+.1,k%3===0?0x8dd9fa:0x30789b,.34);
              box(a,j*j*8,h*k,18.3*d,13.3*d,1.1,[0xffbb4e,0xfb6153,teal][j+1],.34);
            }
          }
          z=45;r=35;break;
        case 'marina_bay':
          pool(0,15,51,14);
          for(let j=-1;j<=1;j++){
            glasshouse(j*30,-3,14,13,35,white);
            bar([j*30-7,5,0],[j*30+2,0,34],1.65,white);
          }
          box(0,-3,37,99,15,3,white);box(0,-3,40,89,10,1,teal);
          z=41;r=55;break;
        case 'sepang':
          for(let j=-2;j<=2;j++){
            fan(18*j,0,17,13,j+2);box(18*j,0,.5,17,17,4,glass);
            for(let i=0;i<5;i++)box(18*j,i*2.3,1,17,2,9-i, i%2?ink:white);
          }
          z=24;break;
        case 'madring':
          for(let j=-2;j<=2;j++){
            glasshouse(j*18,0,16,45,11,white);
            for(let k=-4;k<=4;k++)box(j*18,k*4,12,14,1.4,1,steel);
            box(j*18,24,1,16,2,6,ink);
          }
          box(0,-18,12,91,5,3,ink);z=14;break;
        case 'red_bull_ring':peaks(true);z=40;break;
        case 'spa':peaks(false);for(let i=0;i<12;i++)grove(-49+8*i,23,9+4*Math.cos(i));z=32;break;
        case 'zandvoort':
          pool(-15,-10,62,20);
          for(let j=-4;j<=4;j++){
            const x=j*12,h=7+4*Math.sin(j*8);
            for(let k=0;k<12;k++){
              const V=i=>p(x+Math.cos(i*tau/12)*16,14+Math.sin(i*tau/12)*11,0);
              tri(V(k),V(k+1),p(x,14,h),k%2?0xddb07a:0xc99656);
            }
          }
          z=11;break;
        case 'interlagos':
          pool(-25,7,39,19);pool(32,-2,18,15);
          for(let j=-3;j<=3;j++)glasshouse(j*14,-18,11,10,11+Math.abs(Math.sin(j*2))*21,j%2?white:ink);
          z=8;r=63;break;
        case 'monza':
          for(let j=0;j<40;j++){
            const V=(i,d,z)=>p((58+d)*Math.cos(i*.075+.2),(21+d)*Math.sin(i*.075+.2),z);
            quad(V(j,0,1),V(j,12,9),V(j+1,12,9),V(j+1,0,1),j%2?0x778697:0x67768b);
            bar(V(j,12,9).map((v,i)=>(v-[X,Y,.23][i])/K),V(j+1,12,9).map((v,i)=>(v-[X,Y,.23][i])/K),.9,white);
            if(j%4===0)box(69*Math.cos(j*.075+.2),33*Math.sin(j*.075+.2),0,2,2,9,steel);
          }
          for(let j=-4;j<=4;j++)grove(j*11,0,14);z=10;r=66;break;
        case 'silverstone':
          glasshouse(0,0,89,19,11,steel);
          for(let i=0;i<9;i++){
            const v=i*10-45,h=15+11*Math.abs(Math.cos(i*.53));
            quad(p(v,12,13),p(v+10,12,13),p(v+10,-12,h+2),p(v,-12,h),i%2?white:0x9cb7d8);
            bar([v,-12,h],[v+10,-12,h+2],.76,ink);
          }
          z=25;break;
        case 'catalunya':
          glasshouse(0,0,79,18,16,ink);
          for(let i=0;i<3;i++){box(0,0,17+i*3,84-i*7,23-i*4,1.2,i%2?ink:white);box(0,0,18+i*3,73-i*8,18-i*5,2,glass)}
          for(let i=-3;i<=3;i++)box(i*11,11,1,1,2,16,ink);z=24;break;
        case 'hungaroring':
          for(let j=-3;j<=3;j++){add('Pit',X+j*9.5,Y,.6,0,1);box(j*9.5,0,14,9.5,18,1,j%2?ink:white)}
          glasshouse(-40,0,12,17,24);glasshouse(40,0,12,17,24);z=16;break;
        case 'losail':
          for(let i=-3;i<=3;i++){
            const x=i*14,y=Math.cos(i*.52)*16;
            add('Mast',X+x,Y+y,0,i*.24,1.45);
            box(x,y,26,10,3,2,white,i*.24);box(x,y,0,10,9,3,ink);
            for(let k=0;k<5;k++)box(x,y+6+k*2,0,13,2,8-k,k%2?steel:ink);
          }
          z=28;break;
      }
      taken.push([X,Y,r*K]);
      focusGlow=[X,Y];host.dataset.landmark=name;
      host.dataset.detailTriangles=String((verts.length-start)/18);
      tags.push([name,p(0,0,z),74,4]);
    }

    function buildCircuit(){
      const outline=TRACK_OUTLINES[id], profile=outline.elevation?.profile||[0,0];
      const points=line.slice();
      let fit=0,pose;
      for(let deg=-90;deg<90;deg+=3){
        const t=deg*Math.PI/180,c=Math.cos(t),s=Math.sin(t);
        const xs=points.map(([x,y])=>x*c-y*s),ys=points.map(([x,y])=>y*c+x*s);
        const l=Math.min(...xs),r=Math.max(...xs),b=Math.min(...ys),u=Math.max(...ys);
        const f=Math.min(483/(r-l),271/(u-b));
        if(f>fit){fit=f;pose={c,s,m:(l+r)/2,n:(b+u)/2}}
      }
      const {c,s,m,n}=pose;
      const low=Math.min(...profile);
      for(let i=0;i<count;i++){
        const [x,y]=points[i],p=i*(profile.length-1)/count,j=Math.floor(p),v=p-j;
        line[i]=[(x*c-y*s-m)*fit,(x*s+y*c-n)*fit];
        height[i]=Math.max(0,(profile[j]*(1-v)+profile[j+1]*v-low)*.13);
      }
      const city=['monaco','madring','baku','vegas','marina_bay','miami','jeddah'].includes(id);
      const arid=['losail','bahrain'].includes(id);
      const accent=city?0xff825d:arid?0xf8b76d:0x55d7d4;
      const land=city?0x20243c:arid?0x463537:0x113434;
      const yard=city?0x35405d:arid?0x634941:0x1c5050;
      // Rounded convex base: hull of the telemetry points, expanded 36 units.
      const cloud=[];
      for(let i=0;i<count;i+=4)for(let k=0;k<8;k++){
        const a=k*Math.PI/4;
        cloud.push([line[i][0]+36*Math.cos(a),line[i][1]+36*Math.sin(a)]);
      }
      function hull(vs){
        const out=[];
        for(const p of vs){
          while(out.length>=2){
            const a=out[out.length-2],b=out[out.length-1];
            if((b[0]-a[0])*(p[1]-a[1])>(b[1]-a[1])*(p[0]-a[0]))break;
            out.pop();
          }
          out.push(p);
        }
        out.pop();return out;
      }
      cloud.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
      island=[...hull(cloud),...hull(cloud.reverse())];
      slab(island,-23,10,0x263953,0x28324a);
      slab(island,-13,1.3,accent,accent);
      slab(island,-11.7,11.7,land,0x354156);
      const road=Math.min(1,length*fit/1560);
      ribbon(13*road,.35,yard,land);
      ribbon(9*road,1,0x233d51,0x22334b);
      ribbon(7.7*road,1.85,i=>i<count/3?accent:i<2*count/3?0x7bbaff:0x63ffe5,0x2a545d);
      ribbon(6.6*road,2.1,0x0a1525);ribbon(5.4*road,2.6,i=>(i>>1)%2?0xef402a:0xfff0d7);
      ribbon(4.4*road,2.9,0xffffff);ribbon(3.9*road,3.1,0x3e4c60);ribbon(2.2*road,3.24,0x516071);
      // A pit strip parallel to the local tangent at the timing line.
      const [x,y,a]=onRoute(0),C=Math.cos(a),S=Math.sin(a);
      function local(u,v){return [x+u*C-v*S,y+u*S+v*C]}
      function clear(X,Y,d){return !line.some(([u,v])=>(X-u)**2+(Y-v)**2<d*d)}
      const taken=[];
      function available(X,Y,r){
        return clear(X,Y,r+6*road)&&!taken.some(([u,v,h])=>(u-X)**2+(v-Y)**2<(r+h)**2);
      }
      const side=[1,-1].map(s=>[s,[-30,-20,-10,0,10,20,30].filter(d=>clear(...local(d,s*21),14)).length]).sort((a,b)=>b[1]-a[1])[0][0];
      const h=height[0];pitGlow=local(0,side*16);
      for(let j=-4;j<=4;j++){
        const [X,Y]=local(j*9.5,side*21);
        if(!clear(X,Y,14))continue;
        const p=local(j*9.5,side*11);
        if(clear(...p,6)){
          block(...p,0,9.7,5,h+1.3,0x526372,a);
          block(...p,h+1.3,9.7,.67,.2,0xffd286,a);
        }
        block(X,Y,0,9.5,15,h+.2,0x334562,a);
        add('Pit',X,Y,h+.2,a+(side>0?Math.PI:0),.78);
        taken.push([X,Y,9]);
      }
      for(let i=1;i<13;i++){
        const [u,v,t]=onRoute(-i,(i%2?1:-1)*road*1.6);
        block(u,v,height[count-i]+3.32,1,2.5*road,.12,0xfff7dd,t);
      }
      for(let i=0;i<8;i++)for(let j=0;j<2;j++)
        block(...local(j*road,(i-3.5)*road),h+3.45,road,road,.12,(i+j)%2?0xfffcf4:0x061325,a);
      for(const sign of [-1,1])block(...local(0,sign*7),0,1.4,1.4,h+12,0xaabbd1,a);
      block(x,y,h+12,2.5,16,2.4,accent,a);
      tags=[['СТАРТ / ФИНИШ',[x,y,h+14],32,4]];
      scenery(taken);
      let stands=0;
      for(const i of [0,130,260,390,65,195,325,455,96,164,293,360,485]){
        for(const d of [side,-side]){
          const [u,v,t]=onRoute(i,d*22);
          let ok=false;
          for(const j of [0,-1,1,-2,2]){
            const X=u+j*12*Math.cos(t),Y=v+j*12*Math.sin(t);
            const z=height[i];
            if(!available(X,Y,5.98)||!clear(X,Y,14+5*road))continue;
            block(X,Y,0,12,25,z+.15,0x31455a,t);
            add((stands+j)%3?'Azure':'Coral',X,Y,z+.15,t+(d<0?Math.PI:0),.78);
            taken.push([X,Y,5.98]);ok=true;
            if(tags.length<=2)tags.push(['ТРИБУНЫ',[X,Y,z+14],72,96]);
          }
          if(ok){stands++;break}
        }
        if(stands>=5)break;
      }
      for(let i=8;i<count;i+=16){
        const [X,Y,t]=onRoute(i,10*road);
        const z=height[i];
        if(i%32===8&&lamps.length<16){
          add('Mast',X,Y,z,t,.88);lamps.push([X,Y,16+z]);
          block(X,Y,0,2,2,z+.1,0x677e89,t);
        }
      }
      // Painted escape lanes follow local curvature, outside the apex.
      let last=-28;
      for(let j=12;j<count-10;j+=3){
        const [u,v,t]=onRoute(j);
        const delta=onRoute(j+5)[2]-onRoute(j-5)[2],bend=Math.atan2(Math.sin(delta),Math.cos(delta));
        if(Math.abs(bend)<.55||j-last<26)continue;
        const sign=Math.sign(bend),[U,V]=onRoute(j,sign*16*road);
        if(!available(U,V,6*road))continue;
        const z=height[j]*.55+.18;
        block(U,V,0,23*road,11*road,z,0x36637a,t);
        for(let q=-4;q<=4;q++){
          block(U+Math.cos(t)*q*2.35*road,V+Math.sin(t)*q*2.35*road,z,.95*road,10*road,.14,q%3?accent:0xffffff,t+.21*sign);
        }
        taken.push([U,V,7*road]);last=j;
      }
      // Alternating safety barriers, service edging and marker lights.
      for(let j=0;j<count;j+=3){
        const [U,V,t]=onRoute(j,-9*road);
        if(!clear(U,V,6*road))continue;
        block(U,V,height[j]+1,3.8*road,.65,1.08,j%9?0xa9dcea:accent,t);
      }
      for(let j=0;j<5;j++){
        const [U,V]=local(.98,(j-2)*2.1);
        block(U,V,h+12.6,1.4,1.4,1.2,0xfffcde,a);
      }

      // A small skyline or planting belt, deliberately not a geographic map.
      for(let i=2;i<count;i+=5){
        const [u,v,t]=onRoute(i,i%2?23:-23);
        if(!available(u,v,5))continue;
        taken.push([u,v,5]);
        const z=5+(i*29%14);
        if(city){
          block(u,v,0,8,7,z,0x263e59,t);
          block(u,v,z,8.2,7.2,.6,0x7094a8,t);
          for(let k=2;k<z;k+=3)block(u,v,k,8.2,7.2,.45,k%2?0x4d83a4:0xcea879,t);
        }else if(arid){
          block(u,v,0,9,7,2,0x7b6050,t);
        }else{
          for(let k=0;k<3;k++){
            const size=4.2-k;
            const Y=2+k*2;
            for(let j=0;j<6;j++){
              const vtx=a=>[u+Math.cos(a)*size,v+Math.sin(a)*size,Y];
              tri(vtx(j*Math.PI/3),vtx((j+1)*Math.PI/3),[u,v,Y+z*.37],j%2?0x29836b:0x1a665f);
            }
          }
        }
      }
    }

    // Seven small mesh templates exported from Blender, quantized to 0.01 units.
    const templates={"Coral":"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","Azure":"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","Pit":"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","Mast":"BFJpeGj/5v8BAGj/GgABAKj/GgClBqj/5v+lBgRjgJJo/xoAAQCc/xoA///c/xoAowao/xoApQYEdZasnP8aAP//nP/m////3P/m/6MG3P8aAKMGBIetxpz/5v///2j/5v8BAKj/5v+lBtz/5v+jBgSMk5m//xUACAXh/xUAIAXM/hUAsAaq/hUAmAYEq7O64f8VACAF4f/r/yAFzP7r/7AGzP4VALAGBMnT2+H/6/8gBb//6/8IBar+6/+YBsz+6/+wBgTo8/y//+v/CAW//xUACAWq/hUAmAaq/uv/mAYEUml4ZADm////ZAAaAP//JAAaAKMGJADm/6MGBGOAkmQAGgD//5gAGgABAFgAGgClBiQAGgCjBgR1lqyYABoAAQCYAOb/AQBYAOb/pQZYABoApQYEh63GmADm/wEAZADm////JADm/6MGWADm/6UGBIyTmUEA6/8IBR8A6/8gBTQB6/+wBlYB6/+YBgSrs7ofAOv/IAUfABUAIAU0ARUAsAY0Aev/sAYEydPbHwAVACAFQQAVAAgFVgEVAJgGNAEVALAGBOjz/EEAFQAIBUEA6/8IBVYB6/+YBlYBFQCYBgQkMUNYAA8A+P9wAA8ACACo/w8ANAGQ/w8AJAEELDxRcAAPAAgAcADx/wgAqP/x/zQBqP8PADQBBDRHX3AA8f8IAFgA8f/4/5D/8f8kAaj/8f80AQQ7UW5YAPH/+P9YAA8A+P+Q/w8AJAGQ//H/JAEEJDFDqP/x/yQBkP/x/zQBWADx/2ACcADx/1ACBCw8UZD/8f80AZD/DwA0AVgADwBgAlgA8f9gAgQ0R1+Q/w8ANAGo/w8AJAFwAA8AUAJYAA8AYAIEO1FuqP8PACQBqP/x/yQBcADx/1ACcAAPAFACBCQxQ1gADwBQAnAADwBgAqj/DwCMA5D/DwB8AwQsPFFwAA8AYAJwAPH/YAKo//H/jAOo/w8AjAMENEdfcADx/2ACWADx/1ACkP/x/3wDqP/x/4wDBDtRblgA8f9QAlgADwBQApD/DwB8A5D/8f98AwQkMUOo//H/fAOQ//H/jANYAPH/uARwAPH/qAQELDxRkP/x/4wDkP8PAIwDWAAPALgEWADx/7gEBDRHX5D/DwCMA6j/DwB8A3AADwCoBFgADwC4BAQ7UW6o/w8AfAOo//H/fANwAPH/qARwAA8AqAQEFytFif5+/98HdwF+/98HdwGCAN8Hif6CAN8HBAwWI4n+fv/fB4n+fv+kBncBfv+kBncBfv/fBwQPHC13AX7/3wd3AX7/pAZ3AYIApAZ3AYIA3wcEEyM5dwGCAN8HdwGCAKQGif6CAKQGif6CAN8HBA4ZKYn+ggDfB4n+ggCkBon+fv+kBon+fv/fBwT/8M6p/pf/Cgg7/5f/Cgg7/2kACgip/mkACggEgnppqf6X/woIqf6X/+IHO/+X/+IHO/+X/woIBKachjv/l/8KCDv/l//iBzv/aQDiBzv/aQAKCATRxak7/2kACgg7/2kA4gep/mkA4gep/mkACggElo56qf5pAAoIqf5pAOIHqf6X/+IHqf6X/woIBOr1/6z+dQC2Bzj/dQC2Bzj/kwC2B6z+kwC2BwR3fYKs/nUAtges/nUAzAY4/3UAzAY4/3UAtgcEmJ+mOP91ALYHOP91AMwGOP+TAMwGOP+TALYHBMDJ0Tj/kwC2Bzj/kwDMBqz+kwDMBqz+kwC2BwSKkZas/pMAtges/pMAzAas/nUAzAas/nUAtgcE//DOXf+X/woI7/+X/woI7/9pAAoIXf9pAAoIBIJ6aV3/l/8KCF3/l//iB+//l//iB+//l/8KCASmnIbv/5f/Cgjv/5f/4gfv/2kA4gfv/2kACggE0cWp7/9pAAoI7/9pAOIHXf9pAOIHXf9pAAoIBJaOel3/aQAKCF3/aQDiB13/l//iB13/l/8KCATq9f9g/3UAtgfs/3UAtgfs/5MAtgdg/5MAtgcEd32CYP91ALYHYP91AMwG7P91AMwG7P91ALYHBJifpuz/dQC2B+z/dQDMBuz/kwDMBuz/kwC2BwTAydHs/5MAtgfs/5MAzAZg/5MAzAZg/5MAtgcEipGWYP+TALYHYP+TAMwGYP91AMwGYP91ALYHBP/wzhEAl/8KCKMAl/8KCKMAaQAKCBEAaQAKCASCemkRAJf/CggRAJf/4gejAJf/4gejAJf/CggEppyGowCX/woIowCX/+IHowBpAOIHowBpAAoIBNHFqaMAaQAKCKMAaQDiBxEAaQDiBxEAaQAKCASWjnoRAGkACggRAGkA4gcRAJf/4gcRAJf/CggE6vX/FAB1ALYHoAB1ALYHoACTALYHFACTALYHBHd9ghQAdQC2BxQAdQDMBqAAdQDMBqAAdQC2BwSYn6agAHUAtgegAHUAzAagAJMAzAagAJMAtgcEwMnRoACTALYHoACTAMwGFACTAMwGFACTALYHBIqRlhQAkwC2BxQAkwDMBhQAdQDMBhQAdQC2BwT/8M7FAJf/CghXAZf/CghXAWkACgjFAGkACggEgnppxQCX/woIxQCX/+IHVwGX/+IHVwGX/woIBKachlcBl/8KCFcBl//iB1cBaQDiB1cBaQAKCATRxalXAWkACghXAWkA4gfFAGkA4gfFAGkACggElo56xQBpAAoIxQBpAOIHxQCX/+IHxQCX/woIBOr1/8gAdQC2B1QBdQC2B1QBkwC2B8gAkwC2BwR3fYLIAHUAtgfIAHUAzAZUAXUAzAZUAXUAtgcEmJ+mVAF1ALYHVAF1AMwGVAGTAMwGVAGTALYHBMDJ0VQBkwC2B1QBkwDMBsgAkwDMBsgAkwC2BwSKkZbIAJMAtgfIAJMAzAbIAHUAzAbIAHUAtgc=","Pavilion":"BFynsj7+1P5oAcIB1P5oAcIBLAFoAT7+LAFoAQQvVVs+/tT+aAE+/tT+AADCAdT+AADCAdT+aAEEPG10wgHU/mgBwgHU/gAAwgEsAQAAwgEsAWgBBEuJksIBLAFoAcIBLAEAAD7+LAEAAD7+LAFoAQQ2Y2k+/iwBaAE+/iwBAAA+/tT+AAA+/tT+aAEE//DODP5w/pAB9AFw/pAByAAAALwCOP8AALwCA7tlOwz+cP6QAQz+kAGQATj/AAC8AgT/rFUM/pABkAH0AZABkAHIAAAAvAI4/wAAvAIDu2U79AFw/pAB9AGQAZAByAAAALwC","Boat":"BOr1/+j+9AFaABgB9AFaABgB1P5aAOj+1P5aAAPq9f/o/tT+WgAYAdT+WgAAAET9WgAER2mIOP/e/iMByADe/iMByAA2ASMBOP82ASMBBCQ2RTj/3v4jATj/3v5bAMgA3v5bAMgA3v4jAQQuRFjIAN7+IwHIAN7+WwDIADYBWwDIADYBIwEEOlZwyAA2ASMByAA2AVsAOP82AVsAOP82ASMBBCo+UDj/NgEjATj/NgFbADj/3v5bADj/3v4jAQTq9f9M/5z/wgG0AJz/wgG0ACwBwgFM/ywBwgEEd32CTP+c/8IBTP+c/ywBtACc/ywBtACc/8IBBJifprQAnP/CAbQAnP8sAbQALAEsAbQALAHCAQTAydG0ACwBwgG0ACwBLAFM/ywBLAFM/ywBwgEEipGWTP8sAcIBTP8sASwBTP+c/ywBTP+c/8IBBOr1/+7/UAAgAxIAUAAgAxIAeAAgA+7/eAAgAwR3fYLu/1AAIAPu/1AAwgESAFAAwgESAFAAIAMEmJ+mEgBQACADEgBQAMIBEgB4AMIBEgB4ACADBMDJ0RIAeAAgAxIAeADCAe7/eADCAe7/eAAgAwSKkZbu/3gAIAPu/3gAwgHu/1AAwgHu/1AAIAM=","Control":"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"};
    const assets={};
    for(const [id,payload] of Object.entries(templates)){
      const data=new DataView(Uint8Array.from(atob(payload),c=>c.charCodeAt(0)).buffer);
      const faces=assets[id]=[];
      let pos=0;
      while(pos<data.byteLength){
        const n=data.getUint8(pos),color=data.getUint32(pos)&0xffffff;
        pos+=4;
        const points=[];
        for(let i=0;i<n;i++,pos+=6)points.push([0,2,4].map(d=>data.getInt16(pos+d,true)*.01));
        faces.push([color,points]);
      }
    }
    for(const [id,x,y,z,t,h] of instances){
      const c=Math.cos(t),s=Math.sin(t);
      for(const [color,points] of assets[id]){
        const [a,b,d,e]=points.map(([u,v,w])=>[x+u*c-v*s,y+u*s+v*c,z+w*h]);
        tri(a,b,d,color);
        if(e)tri(a,d,e,color);
      }
    }

    const program=gl.createProgram();
    function shader(type,src){
      const sh=gl.createShader(type);
      gl.shaderSource(sh,src);gl.compileShader(sh);
      if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error('Shader');
      gl.attachShader(program,sh);gl.deleteShader(sh);
    }
    shader(gl.VERTEX_SHADER,`
      attribute vec3 pos,col;
      uniform vec2 rotation; uniform float zoom; uniform vec2 pivot; varying vec3 world;
      varying vec3 ink;
      void main(){
        float x=dot(pos.xy,vec2(rotation.x,-rotation.y));
        float y=dot(pos.xy,rotation.yx);
        float z=pos.z;
        world=pos;gl_Position=vec4((x-pivot.x)*zoom/298.,(-y*.745+z*.667+pivot.y)*zoom/163.,-(y*.667+z*.745)/380.,1.);
        ink=col*(.92+.08*cos(x*.02)+.10*smoothstep(-100.,80.,y))
            + vec3(.02,.05,.09)*(1.-smoothstep(-170.,80.,y));
      }`);

    // Local light in world coordinates, not fixed to the screen.
    shader(gl.FRAGMENT_SHADER,`precision mediump float;
    varying vec3 ink,world;
    uniform vec3 lamp[16];
    void main(){
      vec3 light=vec3(0.);
      for(int i=0;i<16;i++){
        vec2 d=(world.xy-lamp[i].xy)*.037;
        float falloff=max(0.,1.-dot(d,d));
        light+=falloff*falloff*vec3(.13,.21,.27);
      }
      vec2 harbour=(world.xy-vec2(${focusGlow.map(v=>v.toFixed(2)).join(',')}))*vec2(.014,.028);
      light+=vec3(.0,.17,.19)*max(0.,1.-dot(harbour,harbour));
      vec2 wall=(world.xy-vec2(${pitGlow.map(v=>v.toFixed(2)).join(',')}))*vec2(.036,.015);
      light+=vec3(.21,.105,.04)*max(0.,1.-dot(wall,wall));
      float grain=fract(sin(dot(mod(world.xy,32.),vec2(1.63,2.19)))*89.);
      float intensity=world.z<4.? .038:.008;
      vec3 surface=ink+vec3((grain-.5)*intensity);
      if(world.z>.19 && world.z<.24)surface+=vec3(.00,.09,.13)*pow(abs(cos(world.y*.83+.3*sin(world.x*.25))),8.);
      gl_FragColor=vec4(surface+light*step(.0,world.z),1.);
    }`);
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Link');
    gl.useProgram(program);
    const data=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,data);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STATIC_DRAW);
    for(const [name,offset] of [['pos',0],['col',12]]){
      const location=gl.getAttribLocation(program,name);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location,3,gl.FLOAT,false,24,offset);
    }
    const rot=gl.getUniformLocation(program,'rotation');
    const zoom=gl.getUniformLocation(program,'zoom');
    gl.uniform3fv(gl.getUniformLocation(program,'lamp[0]'),new Float32Array(lamps.flat()));
    canvas.width=1192;canvas.height=652;
    gl.viewport(0,0,canvas.width,canvas.height);gl.enable(gl.DEPTH_TEST);
    canvas.setAttribute('aria-label',TRACK_REGISTRY[id].name+': повернуть стрелками, Enter для приближения, Home для сброса');
    canvas.setAttribute('role','slider');canvas.tabIndex=0;
    canvas.setAttribute('aria-valuemin','-180');canvas.setAttribute('aria-valuemax','180');
    const pivot=gl.getUniformLocation(program,'pivot');
    let center=null,overviewFit=1;
    function magnify(x=0,y=0){
      const a=angle*Math.PI/180, c=Math.cos(a),s=Math.sin(a);
      // Project onto the circuit's reference plane. Clamp to the island's extents.
      const u=x*298/overviewFit,v=y*163/(.745*overviewFit);
      center=center?null:[Math.min(275,Math.max(-275,c*u+s*v)),Math.min(167,Math.max(-167,c*v-s*u))];
      set(angle);
    }
    function draw(){
      frame=0;if(dead)return;
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      const c=Math.cos(angle*Math.PI/180),s=Math.sin(angle*Math.PI/180);
      overviewFit=Math.min(1,284/Math.max(...island.map(([x,y])=>Math.abs(c*x-s*y))),151/Math.max(...island.map(([x,y])=>Math.abs((s*x+c*y)*.745)+17.5)));
      const fit=center?(center.length===3?3.7:4.25):overviewFit;
      const dx=center?c*center[0]-s*center[1]:0;
      const dy=center?(s*center[0]+c*center[1])*.745-(center[2]||6):0;
      gl.uniform2f(pivot,dx,dy);
      stage.classList.toggle('yas-close',!!center);
      panel.querySelector('.yas-hint').textContent=center?'Нажми ещё раз, чтобы отдалить':'Нажми на участок трассы, чтобы приблизить';
      gl.uniform1f(zoom,fit);gl.uniform2f(rot,c,s);
      function project(x,y,z){
        return [50+(c*x-s*y-dx)*fit*50/298,50+((s*x+c*y)*.745-z*.667-dy)*fit*50/163];
      }
      for(const {pos,node,wire,anchor,left,top} of labels){
        const [u,v]=project(...pos);
        const tx=left+Math.max(-3,Math.min(3,(u-left)*.13));
        node.style.left=tx+'%';
        wire.setAttribute('points',tx+','+top+' '+tx+','+(top<50?12:88)+' '+u+','+v);
        anchor.style.left=u+'%';anchor.style.top=v+'%';
      }
      flares.forEach((f,i)=>{
        const [u,v]=project(...lamps[i]);
        f.style.left=u+'%';f.style.top=v+'%';
      });
      gl.drawArrays(gl.TRIANGLES,0,verts.length/6);
      canvas.setAttribute('aria-valuenow',String(angle));
    }
    function set(value){
      angle=((Math.round(value)+540)%360+360)%360-180;
      if(!frame)frame=requestAnimationFrame(draw);
    }
    let drag;
    canvas.onpointerdown=e=>{
      if(!e.isPrimary || e.button!==0)return;
      canvas.setPointerCapture(e.pointerId);drag=[e.clientX,angle,e.pointerId,e.clientY,false];
    };
    canvas.onpointermove=e=>{
      if(!drag||drag[2]!==e.pointerId)return;
      if(Math.hypot(e.clientX-drag[0],e.clientY-drag[3])>5)drag[4]=true;
      if(drag[4])set(drag[1]+(e.clientX-drag[0])*.55);
    };
    canvas.onpointerup=e=>{
      if(drag&&drag[2]===e.pointerId&&!drag[4]){
        const r=canvas.getBoundingClientRect();
        magnify(2*(e.clientX-r.left)/r.width-1,2*(e.clientY-r.top)/r.height-1);
      }
      drag=null;
    };
    canvas.onlostpointercapture=canvas.onpointercancel=()=>{drag=null};
    canvas.onkeydown=e=>{
      if(e.key==='Home')center=null;
      if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();magnify();return}
      const key={ArrowLeft:angle-10,ArrowRight:angle+10,Home:-8,End:172}[e.key];
      if(key!==undefined){e.preventDefault();e.stopPropagation();set(key)}
    };
    panel.className='yas-scene';
    panel.innerHTML='<div class="yas-tools"><button aria-label="Повернуть влево" type="button">←</button><button type="button">Исходный ракурс</button><button aria-label="Повернуть вправо" type="button">→</button></div>';
    const stage=document.createElement('div');
    stage.className='yas-stage';panel.prepend(stage);stage.append(canvas);
    const ns='http://www.w3.org/2000/svg', guides=document.createElementNS(ns,'svg');
    guides.setAttribute('viewBox','0 0 100 100');guides.setAttribute('preserveAspectRatio','none');
    guides.setAttribute('aria-hidden','true');stage.append(guides);
    function pin(cls){
      const el=document.createElement('span');el.className=cls;stage.append(el);return el;
    }
    const flares=lamps.map(()=>pin('yas-flare'));
    const labels=(tags||[
      ['СТАРТ / ФИНИШ',[-4,-18,18],34,4],
      ['ПИТ-ЛЕЙН',[9,-7,4],78,4],
      ['ГАВАНЬ',[-121,55,4],27,96]
    ]).map(([title,pos,left,top])=>{
      const node=pin('yas-tag'),anchor=pin('yas-anchor');
      node.textContent=title;node.style.top=top+'%';
      const wire=document.createElementNS(ns,'polyline');guides.append(wire);
      return {node,pos,anchor,wire,left,top};
    });
    const marker=labels.find(item=>item.node.textContent===host.dataset.landmark);
    if(marker){
      const pin=marker.node;
      pin.style.cssText+=';color:#ffdcac;border-color:#ffc5818c;cursor:pointer;pointer-events:auto;';
      pin.tabIndex=0;pin.setAttribute('role','button');
      pin.setAttribute('aria-label','Приблизить: '+host.dataset.landmark);
      pin.onclick=()=>{center=[marker.pos[0],marker.pos[1],Math.max(7,marker.pos[2]*.38)];set(angle);canvas.focus({preventScroll:true})};
      pin.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();pin.click()}};
    }
    const hint=document.createElement('span');hint.className='yas-hint';panel.append(hint);
    panel.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{if(i===1)center=null;set(i===1?-8:angle+20*(i-1))});
    draw();
    if(gl.getError()!==gl.NO_ERROR || gl.isContextLost())throw Error('Context');
    host.append(panel);host.classList.add('yas-live');
    const observer=new MutationObserver(()=>{
      if(!host.isConnected){observer.disconnect();clean()}
    });
    const modal=document.getElementById('modalBody');
    if(modal?.contains(host))observer.observe(modal,{childList:true});
    // A view change may remove the scene while the circuit modal stays open.
    if(host.parentElement?.id==='circuitScene')observer.observe(host.parentElement,{childList:true});
  }catch{clean()}
};
