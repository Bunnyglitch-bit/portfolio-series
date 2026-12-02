import { useCallback } from 'react';
import { useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { DRACOLoader, KTX2Loader, MeshoptDecoder } from 'three-stdlib';
import type { GLTFLoader } from 'three-stdlib';

const dracoLoader = new DRACOLoader().setDecoderPath(`${import.meta.env.BASE_URL}draco/`);
const ktxLoaders = new WeakMap<THREE.WebGLRenderer, KTX2Loader>();

function getKTX2Loader(renderer: THREE.WebGLRenderer) {
  let loader = ktxLoaders.get(renderer);
  if (!loader) {
    loader = new KTX2Loader()
      .setTranscoderPath(`${import.meta.env.BASE_URL}basis/`)
      .detectSupport(renderer);
    ktxLoaders.set(renderer, loader);
  }
  return loader;
}

export function usePortfolioGLTF(path: string) {
  const renderer = useThree((state) => state.gl);
  const extendLoader = useCallback((loader: GLTFLoader) => {
    loader.setDRACOLoader(dracoLoader);
    loader.setKTX2Loader(getKTX2Loader(renderer));
    loader.setMeshoptDecoder(MeshoptDecoder);
  }, [renderer]);

  return useGLTF(path, false, false, extendLoader);
}
