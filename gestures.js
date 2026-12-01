// Pointer events cover touchscreens, pens and mice without blocking page scroll outside the robot.
export function attachRobotGestures(element, controls) {
  const pointers = new Map();
  let start = null, pinch = null, moved = false, target = 'move';
  const distance = () => { const [a,b] = [...pointers.values()]; return Math.hypot(a.x-b.x,a.y-b.y); };
  const beginDrag = () => { const point = [...pointers.values()][0]; start = point ? {...controls.read(),pointerX:point.x,pointerY:point.y} : null; };
  element.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (!pointers.size) moved = false;
    pointers.set(event.pointerId, {x:event.clientX,y:event.clientY});
    element.setPointerCapture(event.pointerId);
    if (pointers.size === 1) { const mode=controls.read().mode || 'rotate';target=mode==='move'?(controls.pick?.(event.clientX,event.clientY)||'move'):mode;beginDrag(); }
    else { moved = true; pinch = {distance:Math.max(distance(),1),scale:controls.read().scale}; }
  });
  element.addEventListener('pointermove', event => {
    if (!pointers.has(event.pointerId)) return;
    pointers.set(event.pointerId, {x:event.clientX,y:event.clientY});
    if (pointers.size > 1 && pinch) {
      controls.write({scale:Math.min(1.6,Math.max(.5,pinch.scale*distance()/pinch.distance))});
    } else if (start) {
      const dx=event.clientX-start.pointerX,dy=event.clientY-start.pointerY;
      if (Math.hypot(dx,dy)>8) moved=true;
      if (!moved) return;
      if(target==='leftArm'||target==='rightArm') {
        const side=target==='leftArm'?-1:1;
        controls.write({[target+'Z']:Math.min(2.8,Math.max(-2.8,start[target+'Z']+side*(-dy*.018))),[target+'X']:Math.min(.4,Math.max(-1.7,start[target+'X']-dx*.012))});
      } else if(target==='rotate') controls.write({yaw:start.yaw+dx*.012,pitch:Math.min(.5,Math.max(-.5,start.pitch+dy*.006))});
      else controls.write({x:Math.min(.85,Math.max(-.85,start.x+dx/Math.max(element.clientWidth,1))),y:Math.min(.85,Math.max(-.85,start.y+dy/Math.max(element.clientHeight,1)))});
    }
  });
  const finish = (event, cancelled) => {
    if (!pointers.has(event.pointerId)) return;
    const wasSingle=pointers.size===1;
    pointers.delete(event.pointerId);
    if (!cancelled && wasSingle && !moved) controls.tap(target);
    if (element.hasPointerCapture(event.pointerId)) element.releasePointerCapture(event.pointerId);
    pinch=null;
    beginDrag();
  };
  element.addEventListener('pointerup', event=>finish(event,false));
  element.addEventListener('pointercancel', event=>finish(event,true));
  element.addEventListener('lostpointercapture', event=>finish(event,true));
}
