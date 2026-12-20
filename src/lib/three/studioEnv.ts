import * as THREE from "three";

export type StudioLightingMood = "warmChrome" | "aerospaceCool" | "horologyGold";

/**
 * Generates a high-contrast commercial product-photography HDRI environment
 * using luminous overhead & side softbox strips separated by black negative fill.
 * Produces crisp studio highlight bands across curved chrome, titanium, brass, and glass.
 */
export function createPhotoStudioEnvironment(
  renderer: THREE.WebGLRenderer,
  mood: StudioLightingMood,
): THREE.Texture {
  const studioScene = new THREE.Scene();
  studioScene.background = new THREE.Color("#050507");

  const palette =
    mood === "warmChrome"
      ? {
          top: "#fff7ec",
          key: "#ffe6c7",
          fill: "#cfe4ff",
          rim: "#ffb870",
          floor: "#261d17",
        }
      : mood === "aerospaceCool"
        ? {
            top: "#eef7ff",
            key: "#d6ebff",
            fill: "#7ec2ff",
            rim: "#ff9b66",
            floor: "#101722",
          }
        : {
            top: "#fff5df",
            key: "#ffdca8",
            fill: "#8fb3e8",
            rim: "#f2c272",
            floor: "#121521",
          };

  const makePanel = (
    w: number,
    h: number,
    colorHex: string,
    intensity: number,
    pos: [number, number, number],
    lookTarget: [number, number, number] = [0, 0, 0],
  ) => {
    const col = new THREE.Color(colorHex).multiplyScalar(intensity);
    const mat = new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.lookAt(lookTarget[0], lookTarget[1], lookTarget[2]);
    studioScene.add(mesh);
  };

  // Overhead hero strip softbox (long reflection line along curved chrome & titanium)
  makePanel(14, 3.2, palette.top, 3.4, [0, 9.5, 1.5]);
  // Secondary parallel overhead accent strip
  makePanel(10, 1.4, palette.top, 2.2, [0, 8.8, -5.5]);
  // Key side softbox tower
  makePanel(4.2, 10.5, palette.key, 2.8, [10.5, 3.5, 5.5]);
  // Cool fill light bank on opposite flank (gives rich metallic temperature separation)
  makePanel(3.8, 9.5, palette.fill, 1.95, [-10.5, 3.0, 4.0]);
  // Rear edge-separation rim strip
  makePanel(12, 2.0, palette.rim, 2.6, [0, 4.5, -10.5]);
  // Subtle low studio table bounce card
  makePanel(16, 16, palette.floor, 0.75, [0, -7.5, 0]);

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const renderTarget = pmrem.fromScene(studioScene, 0.025);
  const envTexture = renderTarget.texture;

  // Dispose temporary studio scene meshes & generator cleanly
  studioScene.traverse((obj) => {
    const m = obj as THREE.Mesh;
    if (m.geometry) m.geometry.dispose();
    if (m.material) (m.material as THREE.Material).dispose();
  });
  pmrem.dispose();

  return envTexture;
}
