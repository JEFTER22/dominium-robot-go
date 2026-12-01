// Pointer events cover touchscreens, pens and mice without blocking page scroll outside the robot.
export function attachRobotGestures(element, controls) {
  const pointers = new Map();
  let start = null, pinch = null, moved = false;
  const distance = () => { const [a,b] = [...pointers.values()]; return Math.hypot(a.x-b.x,a.y-b.y); };
  const beginDrag = () => { const point = [...pointers.values()][0]; start = point ? {...point,...controls.read()} : null; };
  element.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (!pointers.size) moved = false;
    pointers.set(event.pointerId, {x:event.clientX,y:event.clientY});
    element.setPointerCapture(event.pointerId);
    if (pointers.size === 1) beginDrag();
    else { moved = true; pinch = {distance:Math.max(distance(),1),scale:controls.read().scale}; }
  });
  element.addEventListener('pointermove', event => {
    if (!pointers.has(event.pointerId)) return;
    pointers.set(event.pointerId, {x:event.clientX,y:event.clientY});
    if (pointers.size > 1 && pinch) {
      controls.write({scale:Math.min(1.6,Math.max(.5,pinch.scale*distance()/pinch.distance))});
    } else if (start) {
      const dx=event.clientX-start.x,dy=event.clientY-start.y;
      if (Math.hypot(dx,dy)>8) moved=true;
      controls.write({yaw:start.yaw+dx*.012,pitch:Math.min(.5,Math.max(-.5,start.pitch+dy*.006))});
    }
  });
  const finish = (event, cancelled) => {
    if (!pointers.has(event.pointerId)) return;
    const wasSingle=pointers.size===1;
    pointers.delete(event.pointerId);
    if (!cancelled && wasSingle && !moved) controls.tap();
    if (element.hasPointerCapture(event.pointerId)) element.releasePointerCapture(event.pointerId);
    pinch=null;
    beginDrag();
  };
  element.addEventListener('pointerup', event=>finish(event,false));
  element.addEventListener('pointercancel', event=>finish(event,true));
  element.addEventListener('lostpointercapture', event=>finish(event,true));
}
