import * as THREE from 'three';

export const drivingRoute = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(0, 0, -190),
    new THREE.Vector3(0, 0, -158),
    new THREE.Vector3(8, 0, -126),
    new THREE.Vector3(10, 0, -96),
    new THREE.Vector3(-8, 0, -68),
    new THREE.Vector3(-12, 0, -38),
    new THREE.Vector3(4, 0, -8),
    new THREE.Vector3(14, 0, 28),
    new THREE.Vector3(0, 0, 62),
  ],
  false,
  'catmullrom',
  0.42,
);

export function routePoint(progress: number, target = new THREE.Vector3()) {
  return drivingRoute.getPointAt(THREE.MathUtils.clamp(progress, 0, 1), target);
}

export function routeTangent(progress: number, target = new THREE.Vector3()) {
  return drivingRoute.getTangentAt(THREE.MathUtils.clamp(progress, 0, 1), target).normalize();
}

export function routeRight(progress: number, target = new THREE.Vector3()) {
  const tangent = routeTangent(progress);
  return target.set(tangent.z, 0, -tangent.x).normalize();
}

export function routeYaw(progress: number) {
  const tangent = routeTangent(progress);
  return Math.atan2(tangent.x, tangent.z);
}
