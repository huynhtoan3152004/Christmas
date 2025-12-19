/**
 * Gift Box - 3D Interactive Gift Box
 */
import * as THREE from 'three';

export class GiftBox {
      constructor(scene, camera, renderer) {
            this.scene = scene;
            this.camera = camera;
            this.renderer = renderer;
            this.group = null;
            this.isVisible = false;
            this.isOpening = false;
            this.lid = null;
            this.onOpenCallback = null;
            this.mouse = new THREE.Vector2();

            this.setupClickListener();
      }

      create() {
            this.group = new THREE.Group();

            // Box body
            const boxGeom = new THREE.BoxGeometry(2, 1.5, 2);
            const boxMat = new THREE.MeshStandardMaterial({
                  color: 0xc41e3a,
                  roughness: 0.3,
                  metalness: 0.5
            });
            const box = new THREE.Mesh(boxGeom, boxMat);
            box.position.y = 0.75;
            box.castShadow = true;
            this.group.add(box);

            // Ribbon vertical
            const ribbonV = new THREE.Mesh(
                  new THREE.BoxGeometry(0.2, 1.6, 2.1),
                  new THREE.MeshStandardMaterial({ color: 0xffd700, roughness: 0.2, metalness: 0.8 })
            );
            ribbonV.position.y = 0.75;
            this.group.add(ribbonV);

            // Ribbon horizontal
            const ribbonH = new THREE.Mesh(
                  new THREE.BoxGeometry(2.1, 0.2, 2.1),
                  new THREE.MeshStandardMaterial({ color: 0xffd700, roughness: 0.2, metalness: 0.8 })
            );
            ribbonH.position.y = 1.5;
            this.group.add(ribbonH);

            // Lid
            this.lid = new THREE.Group();
            const lidBox = new THREE.Mesh(
                  new THREE.BoxGeometry(2.1, 0.3, 2.1),
                  new THREE.MeshStandardMaterial({ color: 0xc41e3a, roughness: 0.3, metalness: 0.5 })
            );
            lidBox.castShadow = true;
            this.lid.add(lidBox);

            // Bow
            const bowGeom = new THREE.TorusGeometry(0.3, 0.08, 8, 16);
            const bowMat = new THREE.MeshStandardMaterial({ color: 0xffd700, roughness: 0.2, metalness: 0.8 });
            const bow1 = new THREE.Mesh(bowGeom, bowMat);
            bow1.position.set(-0.25, 0.25, 0);
            bow1.rotation.y = Math.PI / 4;
            this.lid.add(bow1);

            const bow2 = new THREE.Mesh(bowGeom, bowMat);
            bow2.position.set(0.25, 0.25, 0);
            bow2.rotation.y = -Math.PI / 4;
            this.lid.add(bow2);

            this.lid.position.y = 1.65;
            this.group.add(this.lid);

            // Light inside
            const light = new THREE.PointLight(0xffd700, 0, 5);
            light.position.y = 0.75;
            this.group.add(light);
            this.innerLight = light;

            // Initial state
            this.group.scale.set(0, 0, 0);
            this.group.position.set(0, 2, 5);
            this.scene.add(this.group);
      }

      show() {
            if (!this.group) this.create();
            if (this.isVisible) return;

            this.isVisible = true;

            // Scale up animation
            const startTime = performance.now();
            const animate = () => {
                  const elapsed = (performance.now() - startTime) / 1000;
                  const progress = Math.min(elapsed / 0.5, 1);
                  const scale = this.easeOutBack(progress);

                  this.group.scale.set(scale, scale, scale);

                  if (progress < 1) {
                        requestAnimationFrame(animate);
                  } else {
                        document.getElementById('gift-hint').classList.remove('hidden');
                  }
            };
            animate();
      }

      setupClickListener() {
            this.renderer.domElement.addEventListener('click', (e) => this.onClick(e));
      }

      onClick(event) {
            if (!this.isVisible || this.isOpening) return;

            this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
            this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

            const raycaster = new THREE.Raycaster();
            raycaster.setFromCamera(this.mouse, this.camera);

            const intersects = raycaster.intersectObjects(this.group.children, true);

            if (intersects.length > 0) {
                  this.open();
            }
      }

      open() {
            if (this.isOpening) return;
            this.isOpening = true;

            document.getElementById('gift-hint').classList.add('hidden');

            const startTime = performance.now();
            const animate = () => {
                  const elapsed = (performance.now() - startTime) / 1000;
                  const progress = Math.min(elapsed / 1, 1);

                  // Lid opens
                  this.lid.rotation.x = -this.easeOutBack(progress) * Math.PI / 2;
                  this.lid.position.y = 1.65 + progress * 0.5;
                  this.lid.position.z = -progress * 0.5;

                  // Light intensity
                  this.innerLight.intensity = progress * 3;

                  if (progress < 1) {
                        requestAnimationFrame(animate);
                  } else {
                        if (this.onOpenCallback) {
                              this.onOpenCallback();
                        }
                  }
            };
            animate();
      }

      onOpen(callback) {
            this.onOpenCallback = callback;
      }

      easeOutBack(x) {
            const c1 = 1.70158;
            const c3 = c1 + 1;
            return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
      }

      update(elapsedTime) {
            if (this.group && this.isVisible && !this.isOpening) {
                  this.group.rotation.y = Math.sin(elapsedTime) * 0.2;
                  this.group.position.y = 2 + Math.sin(elapsedTime * 2) * 0.1;
            }
      }
}
