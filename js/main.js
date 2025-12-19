/**
 * Main Application - Orchestration
 */
import { ThreeScene } from './three-scene.js';
import { ChristmasTree } from './christmas-tree.js';
import { GalaxyParticles } from './galaxy-particles.js';
import { HandTracking } from './hand-tracking.js';
import { GiftBox } from './gift-box.js';
import { LetterPopup } from './letter-popup.js';

class ChristmasApp {
      constructor() {
            this.threeScene = null;
            this.christmasTree = null;
            this.galaxyParticles = null;
            this.handTracking = null;
            this.giftBox = null;
            this.letterPopup = null;

            this.init();
      }

      async init() {
            // Show loading screen
            this.updateLoadingText('Đang khởi tạo...');

            // Setup permission button
            const permissionBtn = document.getElementById('grant-permission-btn');
            const retryBtn = document.getElementById('retry-btn');

            permissionBtn.addEventListener('click', () => this.requestCameraPermission());
            retryBtn.addEventListener('click', () => this.requestCameraPermission());

            // Initialize Three.js scene first
            await this.initThreeScene();

            // Show permission screen
            this.showPermissionScreen();
      }

      async initThreeScene() {
            this.updateLoadingText('Đang tạo cảnh 3D...');

            const canvas = document.getElementById('christmas-canvas');
            this.threeScene = new ThreeScene(canvas);

            // Create Christmas tree
            this.christmasTree = new ChristmasTree(this.threeScene.scene);

            // Create galaxy particles
            this.galaxyParticles = new GalaxyParticles(this.threeScene.scene);

            // Create gift box
            this.giftBox = new GiftBox(
                  this.threeScene.scene,
                  this.threeScene.camera,
                  this.threeScene.renderer
            );

            // Create letter popup
            this.letterPopup = new LetterPopup();

            // Gift box open callback
            this.giftBox.onOpen(() => {
                  setTimeout(() => this.letterPopup.show(), 500);
            });

            // Animation loop
            this.threeScene.onAnimate((deltaTime, elapsedTime) => {
                  this.christmasTree.update(elapsedTime);
                  this.galaxyParticles.update(elapsedTime);
                  this.giftBox.update(elapsedTime);
            });
      }

      showPermissionScreen() {
            document.getElementById('loading-screen').classList.add('fade-out');
            setTimeout(() => {
                  document.getElementById('loading-screen').classList.add('hidden');
                  document.getElementById('permission-screen').classList.remove('hidden');
            }, 800);
      }

      async requestCameraPermission() {
            document.getElementById('permission-screen').classList.add('hidden');
            document.getElementById('error-screen').classList.add('hidden');
            document.getElementById('loading-screen').classList.remove('hidden');
            document.getElementById('loading-screen').classList.remove('fade-out');

            this.updateLoadingText('Đang yêu cầu quyền camera...');

            // Initialize hand tracking
            this.handTracking = new HandTracking();

            const hasPermission = await this.handTracking.requestPermission();

            if (!hasPermission) {
                  document.getElementById('loading-screen').classList.add('hidden');
                  document.getElementById('error-screen').classList.remove('hidden');
                  return;
            }

            this.updateLoadingText('Đang tải hand tracking...');

            try {
                  await this.handTracking.initialize();

                  // Setup gesture callback
                  this.handTracking.onGesture((gesture) => {
                        if (gesture === 'spread') {
                              this.giftBox.show();
                        }
                  });

                  // Start tracking
                  this.handTracking.start();

                  // Show main container
                  this.showMainScreen();
            } catch (error) {
                  console.error('Hand tracking init failed:', error);
                  // Still show main screen, just without hand tracking
                  this.showMainScreen();
            }
      }

      showMainScreen() {
            document.getElementById('loading-screen').classList.add('fade-out');
            setTimeout(() => {
                  document.getElementById('loading-screen').classList.add('hidden');
                  document.getElementById('main-container').classList.remove('hidden');
            }, 800);
      }

      updateLoadingText(text) {
            const loadingText = document.querySelector('.loading-text');
            if (loadingText) {
                  loadingText.textContent = text;
            }
      }
}

// Start app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
      new ChristmasApp();
});
