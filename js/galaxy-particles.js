/**
 * Galaxy Particles - Snowflake galaxy effect
 */
import * as THREE from 'three';

export class GalaxyParticles {
      constructor(scene) {
            this.scene = scene;
            this.particles = null;
            this.particleCount = 5000;
            this.create();
      }

      create() {
            const geometry = new THREE.BufferGeometry();
            const positions = new Float32Array(this.particleCount * 3);
            const colors = new Float32Array(this.particleCount * 3);
            const sizes = new Float32Array(this.particleCount);

            const colorInside = new THREE.Color(0x00d4ff);
            const colorOutside = new THREE.Color(0xbd00ff);
            const colorWhite = new THREE.Color(0xffffff);

            for (let i = 0; i < this.particleCount; i++) {
                  const i3 = i * 3;
                  const radius = Math.random() * 25 + 5;
                  const spinAngle = radius * 0.5;
                  const branchAngle = ((i % 3) / 3) * Math.PI * 2;

                  const randomX = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 3;
                  const randomY = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 3;
                  const randomZ = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 3;

                  positions[i3] = Math.cos(branchAngle + spinAngle) * radius + randomX;
                  positions[i3 + 1] = (Math.random() - 0.5) * 20 + 5 + randomY;
                  positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + randomZ;

                  const mixedColor = Math.random() > 0.7 ? colorWhite.clone() : colorInside.clone().lerp(colorOutside, radius / 30);
                  colors[i3] = mixedColor.r;
                  colors[i3 + 1] = mixedColor.g;
                  colors[i3 + 2] = mixedColor.b;
                  sizes[i] = Math.random() * 0.5 + 0.1;
            }

            geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
            geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
            geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

            const material = new THREE.PointsMaterial({
                  size: 0.15,
                  sizeAttenuation: true,
                  vertexColors: true,
                  transparent: true,
                  opacity: 0.8,
                  blending: THREE.AdditiveBlending,
                  depthWrite: false
            });

            this.particles = new THREE.Points(geometry, material);
            this.scene.add(this.particles);
      }

      update(elapsedTime) {
            if (this.particles) {
                  this.particles.rotation.y = elapsedTime * 0.05;
                  this.particles.position.y = Math.sin(elapsedTime * 0.3) * 0.5;
            }
      }

      dispose() {
            if (this.particles) {
                  this.particles.geometry.dispose();
                  this.particles.material.dispose();
                  this.scene.remove(this.particles);
            }
      }
}
