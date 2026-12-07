import { useEffect, useRef } from 'react';

function makeLabel(THREE, text, color) {
  const canvas = document.createElement('canvas');
  canvas.width = 180;
  canvas.height = 180;
  const context = canvas.getContext('2d');
  context.fillStyle = 'rgba(14, 20, 24, .94)';
  context.beginPath();
  context.roundRect(12, 12, 156, 156, 38);
  context.fill();
  context.strokeStyle = color;
  context.lineWidth = 5;
  context.stroke();
  context.fillStyle = color;
  context.font = '600 62px Arial, sans-serif';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(text, 90, 93);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false }));
}

export default function ThreeHero() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const pointer = { x: 0, y: 0 };
    const surface = mount.parentElement || mount;
    let disposed = false;
    let visible = true;
    let renderer;
    let scene;
    let resizeObserver;
    let intersectionObserver;

    const onMove = (event) => {
      const rect = mount.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const onLeave = () => { pointer.x = 0; pointer.y = 0; };

    import('three').then((THREE) => {
      if (disposed) return;

      try {
        scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
        camera.position.set(0, 0, 9);
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.4));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.setClearColor(0x000000, 0);
        mount.appendChild(renderer.domElement);

        scene.add(new THREE.HemisphereLight(0xd8e9e6, 0x27313b, 2.2));
        const key = new THREE.PointLight(0x9de0ce, 18, 15);
        key.position.set(0.5, 3, 5);
        scene.add(key);
        const rim = new THREE.PointLight(0x937bb8, 9, 12);
        rim.position.set(3, -1, -2);
        scene.add(rim);

        const laptop = new THREE.Group();
        const shell = new THREE.MeshStandardMaterial({ color: 0x85959a, metalness: 0.76, roughness: 0.3 });
        const dark = new THREE.MeshStandardMaterial({ color: 0x182126, metalness: 0.48, roughness: 0.33 });
        const display = new THREE.MeshStandardMaterial({ color: 0x152b2d, emissive: 0x1b5145, emissiveIntensity: 0.65, roughness: 0.4 });

        const base = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.1, 1.5), shell);
        base.position.y = -0.52;
        laptop.add(base);
        const keyboard = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.014, 0.72), dark);
        keyboard.position.set(0, -0.458, -0.05);
        laptop.add(keyboard);
        const pad = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.014, 0.26), shell);
        pad.position.set(0, -0.452, 0.42);
        laptop.add(pad);

        const screenGroup = new THREE.Group();
        screenGroup.position.set(0, -0.45, -0.69);
        const screenFrame = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.42, 0.09), shell);
        screenFrame.position.y = 0.7;
        screenGroup.add(screenFrame);
        const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.02, 1.24), display);
        screen.position.set(0, 0.7, 0.05);
        screenGroup.add(screen);
        const screenAccent = new THREE.MeshStandardMaterial({ color: 0x83d7c0, emissive: 0x348c76, emissiveIntensity: 0.6 });
        [-0.35, -0.12, 0.11].forEach((y, index) => {
          const line = new THREE.Mesh(new THREE.BoxGeometry(index === 1 ? 0.6 : 0.84, 0.024, 0.01), screenAccent);
          line.position.set(-0.42, y + 0.72, 0.06);
          screenGroup.add(line);
        });
        laptop.add(screenGroup);
        laptop.position.set(1.38, -0.58, -0.35);
        laptop.rotation.set(-0.1, -0.35, -0.04);
        laptop.scale.setScalar(0.85);
        scene.add(laptop);

        const badges = [
          { text: 'Py', color: '#9de0ce', position: [0.2, 1.48, 0.1] },
          { text: 'AI', color: '#c1a9e2', position: [2.55, 0.55, 0.4] },
          { text: 'ML', color: '#9bc4d5', position: [2.35, -1.35, 0.25] },
        ].map(({ text, color, position }) => {
          const badge = makeLabel(THREE, text, color);
          badge.position.set(...position);
          badge.scale.set(0.37, 0.37, 1);
          scene.add(badge);
          return badge;
        });

        const dustCount = window.innerWidth < 650 ? 44 : 76;
        const dust = new Float32Array(dustCount * 3);
        for (let i = 0; i < dustCount; i += 1) {
          dust[i * 3] = (Math.random() - 0.5) * 6.6;
          dust[i * 3 + 1] = (Math.random() - 0.5) * 4.6;
          dust[i * 3 + 2] = -1.5 - Math.random() * 2;
        }
        const dustGeometry = new THREE.BufferGeometry();
        dustGeometry.setAttribute('position', new THREE.BufferAttribute(dust, 3));
        scene.add(new THREE.Points(dustGeometry, new THREE.PointsMaterial({ color: 0xc1d8d3, size: 0.014, transparent: true, opacity: 0.46, depthWrite: false })));

        const resize = () => {
          if (!renderer) return;
          const { width, height } = mount.getBoundingClientRect();
          if (!width || !height) return;
          renderer.setSize(width, height, false);
          camera.aspect = width / height;
          camera.position.z = width < 500 ? 10 : 9;
          camera.updateProjectionMatrix();
        };
        resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(mount);
        resize();

        const raycaster = new THREE.Raycaster();
        const mouse = new THREE.Vector2();
        let last = performance.now();
        let elapsed = 0;
        renderer.setAnimationLoop((time) => {
          if (!visible || document.hidden) { last = time; return; }
          const delta = Math.min((time - last) / 1000, 0.04);
          last = time;
          elapsed += delta;

          laptop.rotation.y += (-0.35 + pointer.x * 0.09 - laptop.rotation.y) * 0.025;
          laptop.rotation.x += (-0.1 + pointer.y * 0.035 - laptop.rotation.x) * 0.025;
          laptop.position.y = -0.58 + Math.sin(elapsed * 0.6) * 0.025;
          badges.forEach((badge, index) => {
            badge.position.y += Math.sin(elapsed * 0.55 + index * 2) * 0.0008;
          });
          mouse.set(pointer.x, -pointer.y);
          raycaster.setFromCamera(mouse, camera);
          const hovered = raycaster.intersectObjects(badges)[0]?.object;
          badges.forEach((badge) => {
            const size = badge === hovered ? 0.44 : 0.37;
            badge.scale.lerp(new THREE.Vector3(size, size, 1), 0.12);
          });
          camera.position.x += (pointer.x * 0.12 - camera.position.x) * 0.025;
          camera.position.y += (-pointer.y * 0.08 - camera.position.y) * 0.025;
          camera.lookAt(0, 0, 0);
          renderer.render(scene, camera);
        });

        intersectionObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
        intersectionObserver.observe(mount);
        surface.addEventListener('pointermove', onMove, { passive: true });
        surface.addEventListener('pointerleave', onLeave);
      } catch (error) {
        console.warn('Three.js hero unavailable; using the static portrait.', error);
        renderer?.dispose();
        renderer?.domElement.remove();
      }
    }).catch((error) => console.warn('Could not load the 3D scene.', error));

    return () => {
      disposed = true;
      surface.removeEventListener('pointermove', onMove);
      surface.removeEventListener('pointerleave', onLeave);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      if (renderer) {
        renderer.setAnimationLoop(null);
        scene?.traverse((object) => {
          object.geometry?.dispose();
          if (Array.isArray(object.material)) object.material.forEach((material) => { material.map?.dispose(); material.dispose(); });
          else if (object.material) { object.material.map?.dispose(); object.material.dispose(); }
        });
        renderer.dispose();
        renderer.domElement.remove();
      }
    };
  }, []);

  return <div className="three-hero-scene" ref={mountRef} aria-hidden="true" />;
}
