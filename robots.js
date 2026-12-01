export const CHARACTERS={cremosinho:{name:'Cremosinho',shell:0xdce8e8,accent:0xa4f466,trim:0xff781e},estrelinha:{name:'Estrelinha',shell:0x75bdf2,accent:0xffd96a,trim:0x70dcff},faisca:{name:'Faísca',shell:0xffa34d,accent:0x72f5de,trim:0xff781e}};
export function buildCharacter(THREE,id,logoTexture,faceTexture){
 const config=CHARACTERS[id]||CHARACTERS.cremosinho,materials=[];
 const material=(color,metalness=.3)=>{const m=new THREE.MeshStandardMaterial({color,metalness,roughness:.3});materials.push(m);return m;};
 const basic=options=>{const m=new THREE.MeshBasicMaterial(options);materials.push(m);return m;};
 const box=(p,w,h,d,x,y,z,m)=>{const obj=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);obj.position.set(x,y,z);p.add(obj);return obj;};
 const ball=(p,r,x,y,z,m)=>{const obj=new THREE.Mesh(new THREE.SphereGeometry(r,24,16),m);obj.position.set(x,y,z);p.add(obj);return obj;};
 const shell=material(config.shell),dark=material(0x102638),accent=material(config.accent),trim=material(config.trim),shirt=material(0x08090b,0),glow=material(0x5fe7ff);shirt.roughness=.95;glow.emissive=new THREE.Color(0x30cbe8);glow.emissiveIntensity=.65;
 const root=new THREE.Group();root.name=config.name;
 box(root,1.13,.98,.72,0,1.2,0,shirt);box(root,1.14,.055,.73,0,.73,0,trim);box(root,.38,.06,.73,0,1.7,0,trim);
 const print=new THREE.Mesh(new THREE.PlaneGeometry(.94,.705),basic({map:logoTexture,toneMapped:false}));print.position.set(0,1.22,.367);root.add(print);
 const head=new THREE.Group();head.position.y=2;root.add(head);let faceZ=.477;
 if(id==='estrelinha'){
  const helmet=ball(head,.71,0,0,-.03,shell);helmet.scale.set(1.08,.88,.83);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(.56,.055,10,48),trim);rim.scale.set(1.16,.75,1);rim.position.z=.44;head.add(rim);
  box(head,1.09,.54,.09,0,0,.53,dark);faceZ=.579;
  ball(head,.19,-.79,0,0,accent);ball(head,.19,.79,0,0,accent);
  box(root,.22,.9,.3,-.58,1.2,-.48,shell);box(root,.22,.9,.3,.58,1.2,-.48,shell);
  for(const x of [-.58,.58]){const nozzle=new THREE.Mesh(new THREE.ConeGeometry(.15,.25,16),trim);nozzle.position.set(x,.62,-.48);nozzle.rotation.z=Math.PI;root.add(nozzle);}
  box(head,.035,.24,.035,.44,.62,0,dark);ball(head,.08,.44,.78,0,glow);
 }else{
  const skull=box(head,id==='faisca'?1.23:1.3,id==='faisca'?.9:.85,.8,0,0,0,shell);skull.rotation.z=id==='faisca'?-.03:.02;
  box(head,1.08,.53,.08,0,0,.43,dark);
  if(id==='faisca'){
   for(const x of [-.4,.4]){const antenna=box(head,.055,.29,.055,x,.58,0,dark);antenna.rotation.z=x>0?-.3:.3;ball(head,.09,x*1.14,.76,0,accent);}
   const fin1=box(head,.2,.35,.26,-.73,0,0,trim);fin1.rotation.z=-.3;const fin2=box(head,.2,.35,.26,.73,0,0,trim);fin2.rotation.z=.3;
   for(const x of [-.57,.57]){const wing=box(root,.2,.6,.12,x,1.6,-.43,trim);wing.rotation.z=x>0?-.5:.5;}
  }else{box(head,.05,.27,.05,0,.55,0,dark);ball(head,.1,0,.72,0,accent);ball(head,.16,-.75,0,0,accent);ball(head,.16,.75,0,0,accent);}
 }
 const face=new THREE.Mesh(new THREE.PlaneGeometry(1.06,.51),basic({map:faceTexture,toneMapped:false}));face.position.set(0,0,faceZ);head.add(face);
 const arm=x=>{const g=new THREE.Group();g.position.set(x,1.55,0);root.add(g);ball(g,.15,0,0,0,dark);box(g,.23,.58,.3,0,-.34,0,shell);box(g,.34,.32,.4,0,-.15,0,shirt);box(g,.35,.04,.41,0,-.32,0,trim);ball(g,id==='faisca'?.19:.17,0,-.7,0,accent);return g;};
 const leftArm=arm(-.75),rightArm=arm(.75);
 const leg=x=>{const g=new THREE.Group();g.position.set(x,.7,0);root.add(g);box(g,.25,.45,.3,0,-.23,0,dark);box(g,id==='faisca'?.47:.4,.22,id==='estrelinha'?.66:.58,0,-.55,.1,shell);box(g,.3,.04,.06,0,-.53,id==='estrelinha'?.45:.41,glow);if(id==='faisca')for(let i=0;i<3;i++)box(g,.48,.035,.045,0,-.52+i*.05,.4,dark);return g;};
 const leftLeg=leg(-.28),rightLeg=leg(.28);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(.83,.018,8,70),glow);ring.rotation.x=Math.PI/2;ring.position.y=.02;root.add(ring);
 return {root,head,leftArm,rightArm,leftLeg,rightLeg,materials};
}
export function disposeCharacter(root){root.traverse(obj=>obj.geometry?.dispose());}
