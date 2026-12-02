import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { routePoint, routeRight, routeYaw } from './route';
import type { DriveMode } from './sceneTypes';

type Props = { progress: number; driveMode: DriveMode };

export default function WorldEnvironment({ progress, driveMode }: Props) {
  const road = useMemo(() => createRoadGeometry(), []);
  const railCurves = useMemo(() => [
    createOffsetCurve(-4.65),
    createOffsetCurve(4.65),
  ], []);
  const railGeometries = useMemo(
    () => railCurves.map((curve) => new THREE.TubeGeometry(curve, 240, 0.075, 7, false)),
    [railCurves],
  );
  const sunPosition = useMemo(() => {
    const point = routePoint(0.985);
    const right = routeRight(0.985);
    return [point.x + right.x * 42, 23, point.z + right.z * 42 + 32] as [number, number, number];
  }, []);
  const sunset = THREE.MathUtils.smoothstep(progress, 0.72, 0.94);
  const accent = driveMode === 'track' ? '#e10600' : '#59c9a5';

  return (
    <>
      <color attach="background" args={[progress > 0.94 ? '#111318' : '#101820']} />
      <fog attach="fog" args={[progress > 0.94 ? '#111318' : sunset > 0.4 ? '#865542' : '#18222c', 34, 190]} />
      <ambientLight intensity={0.55 + sunset * 0.08} />
      <directionalLight
        position={[12, 22, -15]}
        intensity={1.6 - sunset * 0.5}
        color={sunset > 0.25 ? '#ffd0a1' : '#d8e6f4'}
      />
      <pointLight position={[2, 4, -188]} intensity={10} distance={28} color="#c7d9ee" decay={2} />
      <pointLight position={[-5, 3, -180]} intensity={5} distance={18} color={accent} decay={2} />
      <SkyDome progress={progress} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.22, -55]} receiveShadow>
        <planeGeometry args={[240, 360]} />
        <meshStandardMaterial color="#141619" roughness={0.94} />
      </mesh>
      <mesh geometry={road} position={[0, 0.015, 0]} receiveShadow>
        <meshStandardMaterial color="#1a1b1e" roughness={0.87} metalness={0.04} />
      </mesh>
      <RoadGlow geometry={road} accent={accent} />
      {railGeometries.map((geometry, index) => (
        <mesh key={`rail-${index}`} geometry={geometry} castShadow>
          <meshStandardMaterial color="#858b92" metalness={0.78} roughness={0.32} />
        </mesh>
      ))}
      <RoadMarkings driveMode={driveMode} />
      <RoadsideInstances driveMode={driveMode} />
      <Tunnel progress={progress} />
      <Bridge progress={progress} />
      <CityBlocks progress={progress} />
      <GarageSet progress={progress} />
      <MountainSilhouette progress={progress} sunset={sunset} />
      <mesh position={sunPosition}>
        <sphereGeometry args={[7, 24, 18]} />
        <meshBasicMaterial color="#f0a16f" toneMapped={false} fog={false} />
      </mesh>
    </>
  );
}

function createRoadGeometry() {
  const segments = 420;
  const halfWidth = 4.5;
  const vertices: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const center = new THREE.Vector3();
  const side = new THREE.Vector3();

  for (let index = 0; index <= segments; index += 1) {
    const progress = index / segments;
    routePoint(progress, center);
    routeRight(progress, side);
    vertices.push(
      center.x - side.x * halfWidth, 0, center.z - side.z * halfWidth,
      center.x + side.x * halfWidth, 0, center.z + side.z * halfWidth,
    );
    uvs.push(0, progress * 20, 1, progress * 20);
    if (index < segments) {
      const base = index * 2;
      indices.push(base, base + 2, base + 1, base + 1, base + 2, base + 3);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function createOffsetCurve(offset: number) {
  const points = Array.from({ length: 220 }, (_, index) => {
    const progress = index / 219;
    const point = routePoint(progress);
    const side = routeRight(progress);
    return point.addScaledVector(side, offset).setY(0.26);
  });
  return new THREE.CatmullRomCurve3(points);
}

const roadVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const roadFragmentShader = `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec3 uAccent;
  void main() {
    float edgeGlow = (1.0 - smoothstep(0.02, 0.08, vUv.x))
      + smoothstep(0.92, 0.98, vUv.x);
    float dash = step(0.48, fract(vUv.y * 28.0 - uTime * 1.7));
    float centerGlow = (1.0 - smoothstep(0.0, 0.009, abs(vUv.x - 0.5))) * dash;
    float glow = clamp(edgeGlow * 0.26 + centerGlow * 0.48, 0.0, 0.55);
    gl_FragColor = vec4(uAccent, glow);
  }
`;

function RoadGlow({ geometry, accent }: { geometry: THREE.BufferGeometry; accent: string }) {
  const material = useMemo(() => new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uAccent: { value: new THREE.Color(accent) },
    },
    vertexShader: roadVertexShader,
    fragmentShader: roadFragmentShader,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  }), [accent]);

  useFrame(({ clock }) => { material.uniforms.uTime.value = clock.elapsedTime; });

  return <mesh geometry={geometry} position={[0, 0.035, 0]} material={material} />;
}

function RoadMarkings({ driveMode }: { driveMode: DriveMode }) {
  const markings = useRef<THREE.InstancedMesh>(null);
  const count = 94;
  const accent = driveMode === 'track' ? '#d9dde2' : '#a9d8ca';

  useLayoutEffect(() => {
    if (!markings.current) return;
    const helper = new THREE.Object3D();
    for (let index = 0; index < count; index += 1) {
      const progress = 0.015 + (index / count) * 0.97;
      const point = routePoint(progress);
      helper.position.set(point.x, 0.035, point.z);
      helper.rotation.y = routeYaw(progress);
      helper.scale.set(0.06, 0.018, index % 4 === 0 ? 2.8 : 1.5);
      helper.updateMatrix();
      markings.current.setMatrixAt(index, helper.matrix);
    }
    markings.current.instanceMatrix.needsUpdate = true;
    markings.current.computeBoundingSphere();
  }, []);

  return (
    <instancedMesh ref={markings} args={[undefined, undefined, count]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color={accent} transparent opacity={0.46} />
    </instancedMesh>
  );
}

function RoadsideInstances({ driveMode }: { driveMode: DriveMode }) {
  const trees = useRef<THREE.InstancedMesh>(null);
  const trunks = useRef<THREE.InstancedMesh>(null);
  const posts = useRef<THREE.InstancedMesh>(null);
  const lamps = useRef<THREE.InstancedMesh>(null);
  const placements = 72;
  const postCount = 46;

  useLayoutEffect(() => {
    const helper = new THREE.Object3D();
    for (let index = 0; index < placements; index += 1) {
      const progress = 0.08 + (index / placements) * 0.82;
      const side = routeRight(progress);
      const point = routePoint(progress);
      const flank = index % 2 === 0 ? 1 : -1;
      const offset = 11 + (index % 5) * 1.7;
      helper.position.set(point.x + side.x * flank * offset, 2.3 + (index % 3) * 0.4, point.z + side.z * flank * offset);
      helper.rotation.set(0, (index * 2.17) % (Math.PI * 2), 0);
      helper.scale.setScalar(1.4 + (index % 4) * 0.18);
      helper.updateMatrix();
      trees.current?.setMatrixAt(index, helper.matrix);
      helper.position.y = 0.85;
      helper.scale.set(1, 1.7, 1);
      helper.updateMatrix();
      trunks.current?.setMatrixAt(index, helper.matrix);
    }

    for (let index = 0; index < postCount; index += 1) {
      const progress = 0.04 + (index / postCount) * 0.91;
      const side = routeRight(progress);
      const point = routePoint(progress);
      const flank = index % 2 === 0 ? 1 : -1;
      helper.position.set(point.x + side.x * flank * 5.5, 0.63, point.z + side.z * flank * 5.5);
      helper.rotation.y = routeYaw(progress);
      helper.scale.set(1, 1, 1);
      helper.updateMatrix();
      posts.current?.setMatrixAt(index, helper.matrix);
      helper.position.y = 1.9;
      helper.position.x += side.x * flank * 0.42;
      helper.position.z += side.z * flank * 0.42;
      helper.updateMatrix();
      lamps.current?.setMatrixAt(index, helper.matrix);
    }

    [trees.current, trunks.current, posts.current, lamps.current].forEach((mesh) => {
      if (mesh) {
        mesh.instanceMatrix.needsUpdate = true;
        mesh.computeBoundingSphere();
      }
    });
  }, []);

  return (
    <>
      <instancedMesh ref={trees} args={[undefined, undefined, placements]} castShadow>
        <coneGeometry args={[1.3, 4.6, 7]} />
        <meshStandardMaterial color={driveMode === 'eco' ? '#284d43' : '#182b24'} roughness={0.88} />
      </instancedMesh>
      <instancedMesh ref={trunks} args={[undefined, undefined, placements]} castShadow>
        <cylinderGeometry args={[0.16, 0.24, 1, 7]} />
        <meshStandardMaterial color="#3a3028" roughness={0.92} />
      </instancedMesh>
      <instancedMesh ref={posts} args={[undefined, undefined, postCount]}>
        <cylinderGeometry args={[0.035, 0.045, 1.25, 6]} />
        <meshStandardMaterial color="#858b92" metalness={0.48} roughness={0.5} />
      </instancedMesh>
      <instancedMesh ref={lamps} args={[undefined, undefined, postCount]}>
        <sphereGeometry args={[0.13, 8, 6]} />
        <meshBasicMaterial color={driveMode === 'track' ? '#cbdcff' : '#b2e8d7'} toneMapped={false} />
      </instancedMesh>
    </>
  );
}

function Tunnel({ progress }: { progress: number }) {
  const arches = useMemo(() => [0.285, 0.302, 0.319, 0.336, 0.353, 0.37], []);
  return (
    <group visible={progress < 0.46}>
      {arches.map((at) => {
        const point = routePoint(at);
        const yaw = routeYaw(at);
        return (
          <group key={at} position={[point.x, 0.15, point.z]} rotation={[0, yaw, 0]}>
            <mesh>
              <torusGeometry args={[5.1, 0.3, 10, 32, Math.PI]} />
              <meshStandardMaterial color="#34383d" metalness={0.35} roughness={0.75} />
            </mesh>
            <mesh position={[0, 5.25, 0]}>
              <boxGeometry args={[9.8, 0.3, 0.24]} />
              <meshStandardMaterial color="#1b1d21" roughness={0.92} />
            </mesh>
            {[-4.8, 4.8].map((x) => (
              <mesh key={x} position={[x, 2.5, 0]}>
                <boxGeometry args={[0.3, 5, 0.3]} />
                <meshStandardMaterial color="#1b1d21" roughness={0.92} />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
}

function Bridge({ progress }: { progress: number }) {
  const point = routePoint(0.53);
  return (
    <group position={[point.x, 0.1, point.z]} rotation={[0, routeYaw(0.53), 0]} visible={progress > 0.34 && progress < 0.72}>
      <mesh position={[0, -0.25, 0]}>
        <boxGeometry args={[12, 0.5, 35]} />
        <meshStandardMaterial color="#30343a" metalness={0.42} roughness={0.73} />
      </mesh>
      {[-5.3, 5.3].map((x) => (
        <group key={x} position={[x, 1.25, 0]}>
          <mesh>
            <boxGeometry args={[0.12, 2.6, 35]} />
            <meshStandardMaterial color="#858b92" metalness={0.7} roughness={0.45} />
          </mesh>
          {[-15, 0, 15].map((z) => (
            <mesh key={z} position={[0, -0.7, z]}>
              <boxGeometry args={[0.16, 3.8, 0.2]} />
              <meshStandardMaterial color="#60666e" metalness={0.6} roughness={0.55} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function CityBlocks({ progress }: { progress: number }) {
  const buildings = useRef<THREE.InstancedMesh>(null);
  const count = 30;

  useLayoutEffect(() => {
    if (!buildings.current) return;
    const helper = new THREE.Object3D();
    for (let index = 0; index < count; index += 1) {
      const at = 0.62 + (index / count) * 0.15;
      const side = routeRight(at);
      const point = routePoint(at);
      const flank = index % 2 === 0 ? 1 : -1;
      const height = 6 + (index % 6) * 2.3;
      helper.position.set(point.x + side.x * flank * (18 + (index % 4) * 3), height / 2, point.z + side.z * flank * (18 + (index % 4) * 3));
      helper.rotation.y = (index % 4) * 0.18;
      helper.scale.set(4 + (index % 3), height, 5 + (index % 4));
      helper.updateMatrix();
      buildings.current.setMatrixAt(index, helper.matrix);
    }
    buildings.current.instanceMatrix.needsUpdate = true;
    buildings.current.computeBoundingSphere();
  }, []);

  return (
    <instancedMesh ref={buildings} args={[undefined, undefined, count]} visible={progress > 0.42 && progress < 0.88}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#282c32" metalness={0.36} roughness={0.78} />
    </instancedMesh>
  );
}

function GarageSet({ progress }: { progress: number }) {
  const origin = routePoint(0);
  return (
    <group position={[origin.x, 0, origin.z - 1]} visible={progress < 0.035}>
      <mesh position={[0, -0.06, 0]} receiveShadow>
        <boxGeometry args={[28, 0.12, 32]} />
        <meshStandardMaterial color="#22252a" roughness={0.82} metalness={0.28} />
      </mesh>
      {[-9, -5, 5, 9].map((x) => (
        <group key={x} position={[x, 5.5, -2]}>
          <mesh>
            <boxGeometry args={[0.24, 11, 0.24]} />
            <meshStandardMaterial color="#33373e" metalness={0.54} roughness={0.55} />
          </mesh>
          <pointLight position={[0, -1.2, 1.5]} intensity={2.2} distance={11} color={x < 0 ? '#d8e6f4' : '#e10600'} />
        </group>
      ))}
      <mesh position={[0, 8, -5]}>
        <boxGeometry args={[22, 0.32, 0.3]} />
        <meshStandardMaterial color="#33373e" metalness={0.62} roughness={0.5} />
      </mesh>
      {[-6, 0, 6].map((x) => (
        <mesh key={x} position={[x, 7.72, -4.7]}>
          <boxGeometry args={[3, 0.035, 0.55]} />
          <meshBasicMaterial color="#dce4ef" toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function MountainSilhouette({ progress, sunset }: { progress: number; sunset: number }) {
  const mountain = useRef<THREE.Group>(null);
  const position = useMemo(() => routePoint(0.96), []);

  useFrame(() => {
    if (mountain.current) mountain.current.visible = progress > 0.76;
  });

  return (
    <group ref={mountain} position={[position.x, 0, position.z + 32]}>
      {Array.from({ length: 13 }, (_, index) => (
        <mesh
          key={index}
          position={[(index - 6) * 13, 8 + (index % 4) * 3, -22 - (index % 3) * 8]}
          scale={[9, 12 + (index % 4) * 4, 1]}
        >
          <coneGeometry args={[1, 2, 4]} />
          <meshStandardMaterial color={sunset > 0.5 ? '#593d35' : '#272e34'} roughness={1} />
        </mesh>
      ))}
    </group>
  );
}

function SkyDome({ progress }: { progress: number }) {
  const sky = useRef<THREE.Mesh>(null);
  const material = useMemo(() => new THREE.ShaderMaterial({
    uniforms: {
      uZenith: { value: new THREE.Color('#070a10') },
      uHorizon: { value: new THREE.Color('#495563') },
      uSunset: { value: 0 },
      uNight: { value: 0 },
    },
    vertexShader: `
      varying vec3 vWorldPosition;
      void main() {
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPosition.xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      precision highp float;
      varying vec3 vWorldPosition;
      uniform vec3 uZenith;
      uniform vec3 uHorizon;
      uniform float uSunset;
      uniform float uNight;
      void main() {
        vec3 direction = normalize(vWorldPosition - cameraPosition);
        float height = max(direction.y, 0.0);
        float horizon = smoothstep(0.0, 0.78, height);
        vec3 daySky = mix(uHorizon, uZenith, horizon);
        vec3 sunsetSky = mix(vec3(0.55, 0.24, 0.17), vec3(0.08, 0.07, 0.12), horizon);
        float glow = exp(-abs(direction.y - 0.06) * 8.0) * uSunset;
        vec3 color = mix(mix(daySky, sunsetSky, uSunset), vec3(0.012, 0.016, 0.026), uNight);
        color += vec3(0.28, 0.1, 0.05) * glow;
        gl_FragColor = vec4(color, 1.0);
      }
    `,
    side: THREE.BackSide,
    depthWrite: false,
  }), []);
  const sunset = THREE.MathUtils.smoothstep(progress, 0.72, 0.94);
  const night = THREE.MathUtils.smoothstep(progress, 0.94, 1);

  useFrame(({ camera }) => {
    if (sky.current) sky.current.position.copy(camera.position);
    material.uniforms.uSunset.value = sunset;
    material.uniforms.uNight.value = night;
  });

  return (
    <mesh ref={sky} frustumCulled={false} scale={450} material={material}>
      <sphereGeometry args={[1, 24, 12]} />
    </mesh>
  );
}
