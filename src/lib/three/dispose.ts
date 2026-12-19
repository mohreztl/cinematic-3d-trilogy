import * as THREE from "three";

export function disposeMaterial(material: THREE.Material): void {
  for (const value of Object.values(material)) {
    if (value && typeof value === "object" && "isTexture" in value && value.isTexture) {
      (value as THREE.Texture).dispose();
    }
  }
  material.dispose();
}

export function disposeScene(scene: THREE.Scene): void {
  scene.traverse((object) => {
    const meshLike = object as THREE.Mesh;
    if (meshLike.geometry) {
      meshLike.geometry.dispose();
    }
    if (meshLike.material) {
      const materials = Array.isArray(meshLike.material)
        ? meshLike.material
        : [meshLike.material];
      for (const mat of materials) {
        disposeMaterial(mat);
      }
    }
    if ("dispose" in object && typeof (object as { dispose?: () => void }).dispose === "function") {
      (object as { dispose: () => void }).dispose();
    }
  });
  if (scene.environment) {
    scene.environment.dispose();
    scene.environment = null;
  }
}
