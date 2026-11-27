import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { SPECTRUMS } from '../data/portfolioData';

export default function ParticleSingularity({ shape, spectrum, shockwaveTick }) {
  const canvasRef = useRef(null);
  const targetPosRef = useRef(null);
  const formationsRef = useRef(null);
  const materialRef = useRef(null);
  const innerMatRef = useRef(null);
  const shockwaveRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      150
    );
    camera.position.z = window.innerWidth < 768 ? 14 : 11.5;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const COUNT = 1500;
    const currentPos = new Float32Array(COUNT * 3);
    const targetPos = new Float32Array(COUNT * 3);

    const formations = {
      vortex: new Float32Array(COUNT * 3),
      sphere: new Float32Array(COUNT * 3),
      hypercube: new Float32Array(COUNT * 3),
      torus: new Float32Array(COUNT * 3),
      galaxy: new Float32Array(COUNT * 3),
      wave: new Float32Array(COUNT * 3)
    };

    const gridCols = 50;
    const gridRows = 30;

    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3;
      const t = i / COUNT;

      // 1. Black Hole Vortex
      const angle = t * Math.PI * 18;
      const radius = 1.4 + t * 5.2;
      formations.vortex[i3] = Math.cos(angle) * radius;
      formations.vortex[i3 + 1] = (Math.random() - 0.5) * (0.45 / (t + 0.25));
      formations.vortex[i3 + 2] = Math.sin(angle) * radius;

      // 2. Neural Dyson Sphere
      const phi = Math.acos(-1 + (2 * i) / COUNT);
      const theta = Math.sqrt(COUNT * Math.PI) * phi;
      const rSphere = 3.6 + (i % 5 === 0 ? 0.45 : 0);
      formations.sphere[i3] = rSphere * Math.cos(theta) * Math.sin(phi);
      formations.sphere[i3 + 1] = rSphere * Math.sin(theta) * Math.sin(phi);
      formations.sphere[i3 + 2] = rSphere * Math.cos(phi);

      // 3. Quantum Hypercube
      const side = 5.2;
      formations.hypercube[i3] = (Math.random() - 0.5) * side;
      formations.hypercube[i3 + 1] = (Math.random() - 0.5) * side;
      formations.hypercube[i3 + 2] = (Math.random() - 0.5) * side;

      // 4. Parametric Torus Knot Fusion Reactor
      const p = 3;
      const q = 4;
      const u = t * Math.PI * 2 * 6;
      const rKnot = 2.4 + Math.cos(q * u) * 0.9;
      formations.torus[i3] = rKnot * Math.cos(p * u);
      formations.torus[i3 + 1] = rKnot * Math.sin(p * u);
      formations.torus[i3 + 2] = Math.sin(q * u) * 1.4;

      // 5. Multi-Arm Spiral Galaxy
      const arms = 4;
      const armIndex = i % arms;
      const dist = Math.pow(Math.random(), 0.75) * 5.6;
      const spinAngle = dist * 1.35 + (armIndex * Math.PI * 2) / arms;
      formations.galaxy[i3] = Math.cos(spinAngle) * dist + (Math.random() - 0.5) * 0.45;
      formations.galaxy[i3 + 1] = (Math.random() - 0.5) * (1.2 / (dist + 0.6));
      formations.galaxy[i3 + 2] = Math.sin(spinAngle) * dist + (Math.random() - 0.5) * 0.45;

      // 6. 3D Quantum Interference Wave Matrix
      const col = i % gridCols;
      const row = Math.floor(i / gridCols);
      const wx = (col / gridCols - 0.5) * 9.5;
      const wz = (row / gridRows - 0.5) * 6.5;
      const wy = Math.sin(wx * 1.1) * Math.cos(wz * 1.1) * 1.45;
      formations.wave[i3] = wx;
      formations.wave[i3 + 1] = wy;
      formations.wave[i3 + 2] = wz;

      currentPos[i3] = formations.vortex[i3];
      currentPos[i3 + 1] = formations.vortex[i3 + 1];
      currentPos[i3 + 2] = formations.vortex[i3 + 2];
    }

    targetPos.set(formations.vortex);
    formationsRef.current = formations;
    targetPosRef.current = targetPos;

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(currentPos, 3));

    const material = new THREE.PointsMaterial({
      color: SPECTRUMS.crimson.hex,
      size: 0.06,
      transparent: true,
      opacity: 0.72
    });
    materialRef.current = material;

    const cloud = new THREE.Points(geometry, material);
    scene.add(cloud);

    const innerMat = new THREE.MeshBasicMaterial({
      color: SPECTRUMS.crimson.hex2,
      wireframe: true,
      transparent: true,
      opacity: 0.22
    });
    innerMatRef.current = innerMat;

    const innerCore = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1, 1), innerMat);
    scene.add(innerCore);

    let mx = 0;
    let my = 0;

    const onMouseMove = (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.position.z = window.innerWidth < 768 ? 14 : 11.5;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('resize', onResize);

    let frameId;
    const animate = () => {
      frameId = requestAnimationFrame(animate);

      const posAttr = geometry.attributes.position;
      const arr = posAttr.array;
      const target = targetPosRef.current;

      for (let i = 0; i < COUNT * 3; i++) {
        arr[i] += (target[i] - arr[i]) * 0.055;
      }
      posAttr.needsUpdate = true;

      const scrollShift = window.scrollY * 0.0012;
      cloud.rotation.y += 0.0022;
      cloud.rotation.x += (my * 0.35 + scrollShift - cloud.rotation.x) * 0.04;
      cloud.rotation.z += (mx * 0.25 - cloud.rotation.z) * 0.04;

      innerCore.rotation.x -= 0.004;
      innerCore.rotation.y += 0.006;

      if (shockwaveRef.current > 0.01) {
        const s = 1 + shockwaveRef.current * 0.2;
        cloud.scale.set(s, s, s);
        innerCore.scale.set(s * 1.15, s * 1.15, s * 1.15);
        shockwaveRef.current *= 0.91;
      } else {
        cloud.scale.set(1, 1, 1);
        innerCore.scale.set(1, 1, 1);
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    if (formationsRef.current && targetPosRef.current && formationsRef.current[shape]) {
      targetPosRef.current.set(formationsRef.current[shape]);
      shockwaveRef.current = 0.8;
    }
  }, [shape]);

  useEffect(() => {
    const pal = SPECTRUMS[spectrum] || SPECTRUMS.crimson;
    if (materialRef.current) materialRef.current.color.setHex(pal.hex);
    if (innerMatRef.current) innerMatRef.current.color.setHex(pal.hex2);
    document.documentElement.style.setProperty('--accent', pal.css);
    document.documentElement.style.setProperty('--accent-alt', pal.css2);
    document.documentElement.style.setProperty('--accent-glow', pal.glow);
    shockwaveRef.current = 0.75;
  }, [spectrum]);

  useEffect(() => {
    if (shockwaveTick > 0) {
      shockwaveRef.current = 0.95;
    }
  }, [shockwaveTick]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full z-0 pointer-events-none"
    />
  );
}
