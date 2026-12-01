export const MOTION_SECONDS={jump:1,dance:5,wave:3,spin:4,celebrate:4,sway:5,clap:4};
export function motionFrame(name,seconds,repeat=false){
 const duration=MOTION_SECONDS[name];if(!duration||seconds<0||(!repeat&&seconds>=duration))return null;
 const t=repeat?seconds%duration:seconds,phase=t/duration*Math.PI*2;
 const p={jump:0,yaw:0,roll:0,headYaw:0,headRoll:0,leftZ:.12,rightZ:-.12,leftX:0,rightX:0,leg:0};
 if(name==='jump')p.jump=Math.sin(t*Math.PI)*.9;
 if(name==='dance'){p.jump=Math.abs(Math.sin(t*7))*.16;p.roll=Math.sin(t*7)*.13;p.headYaw=Math.sin(t*5)*.25;p.leftZ=Math.sin(t*8)*.7;p.rightZ=-p.leftZ;p.leg=Math.sin(t*7)*.4;}
 if(name==='wave'){p.rightZ=2.2+Math.sin(t*12)*.3;p.rightX=-.3;p.headRoll=-.06;}
 if(name==='spin'){p.yaw=phase;p.leftZ=-.75;p.rightZ=.75;p.leftX=p.rightX=-.15;}
 if(name==='celebrate'){p.jump=Math.abs(Math.sin(t*5))*.24;p.leftZ=-2.25+Math.sin(t*9)*.16;p.rightZ=-p.leftZ;p.leftX=p.rightX=-.35;p.roll=Math.sin(t*5)*.07;}
 if(name==='sway'){p.roll=Math.sin(phase)*.18;p.headRoll=-p.roll*.7;p.leftZ=-.65-Math.sin(phase)*.25;p.rightZ=.65-Math.sin(phase)*.25;p.leftX=p.rightX=-.6;}
 if(name==='clap'){const open=(Math.cos(t*8)+1)/2;p.leftZ=.25+open*.7;p.rightZ=-p.leftZ;p.leftX=p.rightX=-1.45;p.headRoll=Math.sin(t*4)*.04;}
 return p;
}
