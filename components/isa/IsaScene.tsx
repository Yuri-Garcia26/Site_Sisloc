'use client';

// Cena das 3 ISAs no escritório, com os cards de cada uma entrando e saindo em turnos.
import { useEffect, useRef } from 'react';
import { createIsaScene } from './scene/sceneEngine';
import { SCENE_MARKUP } from './scene/sceneMarkup';

export default function IsaScene() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? createIsaScene(ref.current) : undefined), []);
  return (
    <div
      className="scene rv"
      id="scene"
      ref={ref}
      dangerouslySetInnerHTML={{ __html: SCENE_MARKUP }}
    />
  );
}
