/**
 * Hand Tracking - MediaPipe Hands Integration
 */
export class HandTracking {
      constructor() {
            this.video = document.getElementById('camera-feed');
            this.isRunning = false;
            this.hands = null;
            this.camera = null;
            this.onGestureCallback = null;
            this.lastGesture = null;
      }

      async requestPermission() {
            try {
                  const stream = await navigator.mediaDevices.getUserMedia({
                        video: { facingMode: 'user', width: 640, height: 480 }
                  });
                  this.video.srcObject = stream;
                  await this.video.play();
                  return true;
            } catch (error) {
                  console.error('Camera permission denied:', error);
                  return false;
            }
      }

      async initialize() {
            // Load MediaPipe scripts dynamically
            await this.loadMediaPipeScripts();

            // Initialize Hands
            this.hands = new window.Hands({
                  locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
            });

            this.hands.setOptions({
                  maxNumHands: 1,
                  modelComplexity: 1,
                  minDetectionConfidence: 0.7,
                  minTrackingConfidence: 0.5
            });

            this.hands.onResults((results) => this.onResults(results));

            // Initialize Camera
            this.camera = new window.Camera(this.video, {
                  onFrame: async () => {
                        if (this.isRunning) {
                              await this.hands.send({ image: this.video });
                        }
                  },
                  width: 640,
                  height: 480
            });
      }

      async loadMediaPipeScripts() {
            const scripts = [
                  'https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js',
                  'https://cdn.jsdelivr.net/npm/@mediapipe/hands/hands.js'
            ];

            for (const src of scripts) {
                  await new Promise((resolve, reject) => {
                        const script = document.createElement('script');
                        script.src = src;
                        script.onload = resolve;
                        script.onerror = reject;
                        document.head.appendChild(script);
                  });
            }
      }

      onResults(results) {
            if (!results.multiHandLandmarks || results.multiHandLandmarks.length === 0) {
                  this.updateIndicator(false);
                  return;
            }

            const landmarks = results.multiHandLandmarks[0];
            this.updateIndicator(true);

            // Detect spread gesture
            const isSpread = this.detectSpreadGesture(landmarks);

            if (isSpread && this.lastGesture !== 'spread') {
                  this.lastGesture = 'spread';
                  if (this.onGestureCallback) {
                        this.onGestureCallback('spread');
                  }
            } else if (!isSpread) {
                  this.lastGesture = null;
            }
      }

      detectSpreadGesture(landmarks) {
            // Get finger tips
            const thumbTip = landmarks[4];
            const indexTip = landmarks[8];
            const middleTip = landmarks[12];
            const ringTip = landmarks[16];
            const pinkyTip = landmarks[20];

            // Get palm base
            const wrist = landmarks[0];

            // Calculate distances from wrist to each fingertip
            const distances = [thumbTip, indexTip, middleTip, ringTip, pinkyTip].map(tip => {
                  return Math.sqrt(Math.pow(tip.x - wrist.x, 2) + Math.pow(tip.y - wrist.y, 2));
            });

            // Calculate spread (distance between thumb and pinky)
            const spreadDistance = Math.sqrt(
                  Math.pow(thumbTip.x - pinkyTip.x, 2) + Math.pow(thumbTip.y - pinkyTip.y, 2)
            );

            // Check if all fingers are extended (spread)
            const avgDistance = distances.reduce((a, b) => a + b) / distances.length;

            return spreadDistance > 0.3 && avgDistance > 0.2;
      }

      updateIndicator(detected) {
            const indicator = document.getElementById('hand-indicator');
            if (detected) {
                  indicator.classList.add('detected');
                  indicator.querySelector('.hand-text').textContent = 'Tay được phát hiện!';
            } else {
                  indicator.classList.remove('detected');
                  indicator.querySelector('.hand-text').textContent = 'Xòe bàn tay để nhận quà';
            }
      }

      onGesture(callback) {
            this.onGestureCallback = callback;
      }

      start() {
            this.isRunning = true;
            if (this.camera) {
                  this.camera.start();
            }
      }

      stop() {
            this.isRunning = false;
            if (this.camera) {
                  this.camera.stop();
            }
      }
}
