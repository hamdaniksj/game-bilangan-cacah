// Kanopi Eksplorer: dunia pohon adalah panggung hangat; animasi selalu memperjelas naik/turunnya level.

import { Camera } from "@babylonjs/core/Cameras/camera";
import { FreeCamera } from "@babylonjs/core/Cameras/freeCamera";
import { Engine } from "@babylonjs/core/Engines/engine";
import { HemisphericLight } from "@babylonjs/core/Lights/hemisphericLight";
import { Color3, Color4 } from "@babylonjs/core/Maths/math.color";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { StandardMaterial } from "@babylonjs/core/Materials/standardMaterial";
import { Texture } from "@babylonjs/core/Materials/Textures/texture";
import { MeshBuilder } from "@babylonjs/core/Meshes/meshBuilder";
import { Scene } from "@babylonjs/core/scene";

const FOREST_BACKGROUND =
  "/manus-storage/kanopi-forest-background_2b47b18b.png";
const CLIMBER_SPRITE = "/manus-storage/pendaki-cilik_e3f8d3f2.png";

export type GameHandle = {
  scene: Scene;
  setClimbLevel: (level: number) => void;
  dispose: () => void;
};

export async function createGameScene(
  engine: Engine,
  canvas: HTMLCanvasElement,
): Promise<GameHandle> {
  const scene = new Scene(engine);
  scene.clearColor = new Color4(0.93, 0.91, 0.79, 1);
  scene.skipPointerMovePicking = true;

  const camera = new FreeCamera("kanopi-camera", new Vector3(0, 0, -10), scene);
  camera.setTarget(Vector3.Zero());
  camera.mode = Camera.ORTHOGRAPHIC_CAMERA;
  const syncCameraFrame = () => {
    const aspect = Math.max(canvas.clientWidth / Math.max(canvas.clientHeight, 1), 0.2);
    const worldHeight = 9;
    const worldWidth = worldHeight * aspect;
    const treeFocus = aspect < 0.75 ? 2.35 : 0;
    camera.orthoLeft = -worldWidth / 2 + treeFocus;
    camera.orthoRight = worldWidth / 2 + treeFocus;
    camera.orthoTop = worldHeight / 2;
    camera.orthoBottom = -worldHeight / 2;
  };
  syncCameraFrame();
  camera.inputs.clear();
  camera.attachControl(canvas, false);

  const light = new HemisphericLight(
    "sunlit-canopy",
    new Vector3(-0.4, 1, -0.6),
    scene,
  );
  light.intensity = 1.08;

  const forest = MeshBuilder.CreatePlane(
    "forest-background",
    { width: 16, height: 9 },
    scene,
  );
  forest.position.z = 1;
  const forestMaterial = new StandardMaterial("forest-material", scene);
  forestMaterial.diffuseTexture = new Texture(FOREST_BACKGROUND, scene, true, false);
  forestMaterial.emissiveColor = new Color3(0.18, 0.18, 0.18);
  forestMaterial.specularColor = Color3.Black();
  forestMaterial.backFaceCulling = false;
  forest.material = forestMaterial;

  const checkpointPositions = [
    new Vector3(3.6, -2.95, -0.05),
    new Vector3(3.18, -1.55, -0.05),
    new Vector3(3.62, -0.12, -0.05),
    new Vector3(3.05, 1.35, -0.05),
    new Vector3(3.55, 2.76, -0.05),
  ];

  const checkpointMaterials = checkpointPositions.map((_, index) => {
    const material = new StandardMaterial(`checkpoint-${index + 1}`, scene);
    material.diffuseColor = new Color3(0.47, 0.38, 0.15);
    material.emissiveColor = new Color3(0.06, 0.05, 0.01);
    material.specularColor = Color3.Black();
    return material;
  });

  checkpointPositions.forEach((position, index) => {
    const fruit = MeshBuilder.CreateSphere(
      `fruit-checkpoint-${index + 1}`,
      { diameter: 0.44, segments: 20 },
      scene,
    );
    fruit.position = position.clone();
    fruit.position.z = 0.1;
    fruit.material = checkpointMaterials[index];

    const leaf = MeshBuilder.CreateDisc(
      `leaf-checkpoint-${index + 1}`,
      { radius: 0.2, tessellation: 18 },
      scene,
    );
    leaf.position = new Vector3(position.x + 0.17, position.y + 0.2, 0.08);
    leaf.scaling.y = 0.55;
    const leafMaterial = new StandardMaterial(`leaf-material-${index + 1}`, scene);
    leafMaterial.diffuseColor = new Color3(0.18, 0.42, 0.2);
    leafMaterial.emissiveColor = new Color3(0.04, 0.1, 0.03);
    leafMaterial.specularColor = Color3.Black();
    leaf.material = leafMaterial;
  });

  const climber = MeshBuilder.CreatePlane(
    "pendaki-cilik",
    { width: 1.72, height: 2.58 },
    scene,
  );
  climber.position = checkpointPositions[0].clone();
  climber.position.x -= 0.58;
  climber.position.y += 0.18;
  climber.position.z = -0.55;
  const climberMaterial = new StandardMaterial("pendaki-material", scene);
  const climberTexture = new Texture(CLIMBER_SPRITE, scene, true, false);
  climberTexture.vScale = -1;
  climberTexture.vOffset = 1;
  climberTexture.hasAlpha = true;
  climberMaterial.diffuseTexture = climberTexture;
  climberMaterial.opacityTexture = climberTexture;
  climberMaterial.useAlphaFromDiffuseTexture = true;
  climberMaterial.emissiveColor = new Color3(0.3, 0.3, 0.3);
  climberMaterial.specularColor = Color3.Black();
  climberMaterial.backFaceCulling = false;
  climber.material = climberMaterial;

  let currentPosition = climber.position.clone();
  let targetPosition = climber.position.clone();
  let pulseTime = 0;
  let activeLevel = 1;

  const refreshCheckpoints = () => {
    checkpointMaterials.forEach((material, index) => {
      const achieved = index + 1 <= activeLevel;
      material.diffuseColor = achieved
        ? new Color3(0.96, 0.49, 0.08)
        : new Color3(0.4, 0.32, 0.14);
      material.emissiveColor = achieved
        ? new Color3(0.34, 0.13, 0.01)
        : new Color3(0.025, 0.018, 0.006);
    });
  };

  const setClimbLevel = (level: number) => {
    activeLevel = Math.max(1, Math.floor(level));
    const checkpointIndex = (activeLevel - 1) % checkpointPositions.length;
    const checkpoint = checkpointPositions[checkpointIndex];
    targetPosition = new Vector3(checkpoint.x - 0.58, checkpoint.y + 0.18, -0.55);
    refreshCheckpoints();
  };

  setClimbLevel(1);

  scene.onBeforeRenderObservable.add(() => {
    syncCameraFrame();
    const delta = Math.min(engine.getDeltaTime(), 40) / 720;
    currentPosition = Vector3.Lerp(currentPosition, targetPosition, Math.min(delta * 5.2, 0.16));
    pulseTime += engine.getDeltaTime() / 1000;
    climber.position.x = currentPosition.x;
    climber.position.y = currentPosition.y + Math.sin(pulseTime * 2.6) * 0.035;
    climber.position.z = currentPosition.z;
    climber.rotation.z = (targetPosition.y - currentPosition.y) * 0.08;
  });

  return {
    scene,
    setClimbLevel,
    dispose: () => {
      scene.dispose();
    },
  };
}
