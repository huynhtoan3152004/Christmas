/**
 * Christmas Tree
 * Creates a magical 3D Christmas tree with decorations
 */

import * as THREE from 'three';

export class ChristmasTree {
      constructor(scene) {
            this.scene = scene;
            this.group = new THREE.Group();
            this.lights = [];
            this.ornaments = [];

            this.create();
            scene.add(this.group);
      }

      create() {
            this.createTrunk();
            this.createTreeLayers();
            this.createStar();
            this.createOrnaments();
            this.createLights();
            this.createGround();
      }

      createTrunk() {
            const geometry = new THREE.CylinderGeometry(0.4, 0.5, 1.5, 8);
            const material = new THREE.MeshStandardMaterial({
                  color: 0x4a3728,
                  roughness: 0.9,
                  metalness: 0.1
            });
            const trunk = new THREE.Mesh(geometry, material);
            trunk.position.y = 0.75;
            trunk.castShadow = true;
            trunk.receiveShadow = true;
            this.group.add(trunk);
      }

      createTreeLayers() {
            const layers = [
                  { radius: 3.5, height: 3, y: 3 },
                  { radius: 2.8, height: 2.5, y: 5.2 },
                  { radius: 2, height: 2, y: 7 },
                  { radius: 1.2, height: 1.5, y: 8.5 }
            ];

            layers.forEach((layer, index) => {
                  const geometry = new THREE.ConeGeometry(layer.radius, layer.height, 32);
                  const material = new THREE.MeshStandardMaterial({
                        color: 0x0f5132,
                        roughness: 0.8,
                        metalness: 0.1,
                        flatShading: false
                  });

                  const cone = new THREE.Mesh(geometry, material);
                  cone.position.y = layer.y;
                  cone.castShadow = true;
                  cone.receiveShadow = true;
                  this.group.add(cone);

                  // Add snow caps
                  this.addSnowCap(layer, index);
            });
      }

      addSnowCap(layer, index) {
            const snowGeometry = new THREE.ConeGeometry(layer.radius * 0.95, layer.height * 0.15, 32);
            const snowMaterial = new THREE.MeshStandardMaterial({
                  color: 0xffffff,
                  roughness: 0.9,
                  metalness: 0,
                  transparent: true,
                  opacity: 0.9
            });

            const snowCap = new THREE.Mesh(snowGeometry, snowMaterial);
            snowCap.position.y = layer.y + layer.height * 0.4;
            snowCap.castShadow = true;
            this.group.add(snowCap);
      }

      createStar() {
            // Create a glowing star at the top
            const starGroup = new THREE.Group();

            // Star shape using custom geometry
            const starShape = new THREE.Shape();
            const points = 5;
            const outerRadius = 0.5;
            const innerRadius = 0.2;

            for (let i = 0; i < points * 2; i++) {
                  const radius = i % 2 === 0 ? outerRadius : innerRadius;
                  const angle = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
                  const x = Math.cos(angle) * radius;
                  const y = Math.sin(angle) * radius;

                  if (i === 0) {
                        starShape.moveTo(x, y);
                  } else {
                        starShape.lineTo(x, y);
                  }
            }
            starShape.closePath();

            const extrudeSettings = {
                  depth: 0.1,
                  bevelEnabled: true,
                  bevelThickness: 0.05,
                  bevelSize: 0.05,
                  bevelSegments: 3
            };

            const starGeometry = new THREE.ExtrudeGeometry(starShape, extrudeSettings);
            const starMaterial = new THREE.MeshStandardMaterial({
                  color: 0xffd700,
                  emissive: 0xffd700,
                  emissiveIntensity: 0.8,
                  roughness: 0.2,
                  metalness: 0.8
            });

            const star = new THREE.Mesh(starGeometry, starMaterial);
            star.rotation.x = Math.PI / 2;
            starGroup.add(star);

            // Add point light for glow effect
            const starLight = new THREE.PointLight(0xffd700, 2, 10);
            starLight.position.set(0, 0, 0.2);
            starGroup.add(starLight);

            starGroup.position.y = 9.5;
            this.group.add(starGroup);
            this.star = starGroup;
      }

      createOrnaments() {
            const colors = [0xc41e3a, 0xffd700, 0x00d4ff, 0xbd00ff, 0xff6b6b];
            const positions = [
                  // Layer 1
                  { x: 2.5, y: 2.5, z: 0 },
                  { x: -2, y: 2.8, z: 1.5 },
                  { x: 0, y: 2.3, z: 2.8 },
                  { x: 1.5, y: 2.6, z: -2 },
                  { x: -2.5, y: 2.4, z: -1 },
                  // Layer 2
                  { x: 1.8, y: 4.5, z: 1 },
                  { x: -1.5, y: 4.8, z: 1.2 },
                  { x: 0, y: 4.3, z: -2 },
                  { x: -1.8, y: 4.6, z: -0.8 },
                  // Layer 3
                  { x: 1, y: 6.5, z: 0.8 },
                  { x: -0.8, y: 6.8, z: 0.6 },
                  { x: 0.5, y: 6.4, z: -1 },
                  // Layer 4
                  { x: 0.5, y: 8, z: 0.3 },
                  { x: -0.4, y: 8.2, z: -0.3 }
            ];

            positions.forEach((pos, index) => {
                  const geometry = new THREE.SphereGeometry(0.2, 16, 16);
                  const material = new THREE.MeshStandardMaterial({
                        color: colors[index % colors.length],
                        roughness: 0.1,
                        metalness: 0.9,
                        emissive: colors[index % colors.length],
                        emissiveIntensity: 0.2
                  });

                  const ornament = new THREE.Mesh(geometry, material);
                  ornament.position.set(pos.x, pos.y, pos.z);
                  ornament.castShadow = true;
                  this.group.add(ornament);
                  this.ornaments.push(ornament);
            });
      }

      createLights() {
            const lightColors = [0xff0000, 0x00ff00, 0x0000ff, 0xffff00, 0xff00ff, 0x00ffff];
            const positions = [
                  // Spiral pattern around the tree
                  { x: 3, y: 2, z: 0.5 },
                  { x: 1.5, y: 2.5, z: 2.5 },
                  { x: -1, y: 3, z: 2.8 },
                  { x: -2.8, y: 3.5, z: 0.5 },
                  { x: -2, y: 4, z: -2 },
                  { x: 0.5, y: 4.5, z: -2.5 },
                  { x: 2.2, y: 5, z: -1 },
                  { x: 2, y: 5.5, z: 1 },
                  { x: 0, y: 6, z: 1.8 },
                  { x: -1.5, y: 6.5, z: 0.5 },
                  { x: -0.8, y: 7, z: -1 },
                  { x: 0.8, y: 7.5, z: -0.5 },
                  { x: 0.5, y: 8, z: 0.5 }
            ];

            positions.forEach((pos, index) => {
                  const color = lightColors[index % lightColors.length];

                  // Small glowing sphere
                  const geometry = new THREE.SphereGeometry(0.08, 8, 8);
                  const material = new THREE.MeshBasicMaterial({
                        color: color,
                        transparent: true,
                        opacity: 0.9
                  });

                  const lightMesh = new THREE.Mesh(geometry, material);
                  lightMesh.position.set(pos.x, pos.y, pos.z);
                  this.group.add(lightMesh);

                  // Point light
                  const pointLight = new THREE.PointLight(color, 0.3, 3);
                  pointLight.position.copy(lightMesh.position);
                  this.group.add(pointLight);

                  this.lights.push({
                        mesh: lightMesh,
                        light: pointLight,
                        baseIntensity: 0.3,
                        phase: Math.random() * Math.PI * 2
                  });
            });
      }

      createGround() {
            // Snow ground
            const groundGeometry = new THREE.CircleGeometry(20, 64);
            const groundMaterial = new THREE.MeshStandardMaterial({
                  color: 0xffffff,
                  roughness: 0.9,
                  metalness: 0
            });

            const ground = new THREE.Mesh(groundGeometry, groundMaterial);
            ground.rotation.x = -Math.PI / 2;
            ground.position.y = 0;
            ground.receiveShadow = true;
            this.group.add(ground);
      }

      update(elapsedTime) {
            // Rotate star slowly
            if (this.star) {
                  this.star.rotation.y = elapsedTime * 0.5;
            }

            // Animate lights (twinkling effect)
            this.lights.forEach((light, index) => {
                  const twinkle = Math.sin(elapsedTime * 3 + light.phase) * 0.5 + 0.5;
                  light.light.intensity = light.baseIntensity + twinkle * 0.4;
                  light.mesh.material.opacity = 0.6 + twinkle * 0.4;
            });

            // Subtle ornament animation
            this.ornaments.forEach((ornament, index) => {
                  ornament.position.y += Math.sin(elapsedTime * 2 + index) * 0.001;
            });
      }
}
