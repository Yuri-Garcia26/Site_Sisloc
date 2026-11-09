"use client";

// Cena das 3 ISAs no escritório com cards animados por ISA (seção "Família ISA").
import { useEffect, useRef } from "react";
import { SCENE_MARKUP } from "./scene/sceneMarkup";
import { createIsaScene } from "./scene/sceneEngine";

export default function IsaScene() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? createIsaScene(ref.current) : undefined), []);
  return <div className="scene rv" id="scene" ref={ref} dangerouslySetInnerHTML={{ __html: SCENE_MARKUP }} />;
}
