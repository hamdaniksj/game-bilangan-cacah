// Kanopi Eksplorer: React membingkai pengalaman, sementara canvas menjadi panggung pohon yang hidup.

import { useEffect, useRef } from "react";
import { Engine } from "@babylonjs/core/Engines/engine";
import { createGameScene, type GameHandle } from "@/game/scene";

type GameCanvasProps = {
  level: number;
};

export default function GameCanvas({ level }: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const handleRef = useRef<GameHandle | null>(null);
  const startedRef = useRef(false);
  const levelRef = useRef(level);

  useEffect(() => {
    levelRef.current = level;
    handleRef.current?.setClimbLevel(level);
  }, [level]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || startedRef.current) return;
    startedRef.current = true;

    const engine = new Engine(canvas, true, {
      preserveDrawingBuffer: true,
      stencil: true,
      adaptToDeviceRatio: true,
    });

    let disposed = false;
    createGameScene(engine, canvas).then((handle) => {
      if (disposed) {
        handle.dispose();
        return;
      }
      handleRef.current = handle;
      handle.setClimbLevel(levelRef.current);
      engine.runRenderLoop(() => handle.scene.render());
    });

    const onResize = () => engine.resize();
    window.addEventListener("resize", onResize);

    return () => {
      disposed = true;
      window.removeEventListener("resize", onResize);
      handleRef.current?.dispose();
      handleRef.current = null;
      engine.dispose();
      startedRef.current = false;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="app-canvas"
      aria-hidden="true"
      style={{ touchAction: "none" }}
    />
  );
}
