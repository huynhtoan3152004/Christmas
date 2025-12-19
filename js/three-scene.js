/**
 * Three.js Scene Setup
 * Handles scene, camera, renderer, and lighting
 */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export class ThreeScene {
    constructor(canvas) {
        this.canvas = canvas;
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        this.clock = new THREE.Clock();
        this.animationCallbacks = [];
        
        this.init();
    }
    
    init() {
        // Scene
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x0a0a1a);
        this.scene.fog = new THREE.FogExp2(0x0a0a1a, 0.015);
        
        // Camera
        this.camera = new THREE.PerspectiveCamera(
            60,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        this.camera.position.set(0, 5, 15);
        
        // Renderer
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            antialias: true,
            alpha: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        
        // Controls
        this.controls = new OrbitControls(this.camera, this.canvas);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
        this.controls.enablePan = false;
        this.controls.minDistance = 8;
        this.controls.maxDistance = 30;
        this.controls.maxPolarAngle = Math.PI / 1.8;
        
        // Lighting
        this.setupLighting();
        
        // Handle resize
        window.addEventListener('resize', () => this.onResize());
        
        // Start render loop
        this.animate();
    }
    
    setupLighting() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0x404080, 0.5);
        this.scene.add(ambientLight);
        
        // Main directional light (moonlight effect)
        const moonLight = new THREE.DirectionalLight(0x8888ff, 0.8);
        moonLight.position.set(10, 20, 10);
        moonLight.castShadow = true;
        moonLight.shadow.mapSize.width = 1024;
        moonLight.shadow.mapSize.height = 1024;
        moonLight.shadow.camera.near = 0.5;
        moonLight.shadow.camera.far = 50;
        this.scene.add(moonLight);
        
        // Warm point light (christmas glow)
        const warmLight = new THREE.PointLight(0xffaa00, 1, 30);
        warmLight.position.set(0, 5, 0);
        this.scene.add(warmLight);
        
        // Rim lights for magical effect
        const rimLight1 = new THREE.PointLight(0x00d4ff, 0.5, 20);
        rimLight1.position.set(-10, 5, -5);
        this.scene.add(rimLight1);
        
        const rimLight2 = new THREE.PointLight(0xbd00ff, 0.5, 20);
        rimLight2.position.set(10, 5, -5);
        this.scene.add(rimLight2);
    }
    
    add(object) {
        this.scene.add(object);
    }
    
    remove(object) {
        this.scene.remove(object);
    }
    
    onAnimate(callback) {
        this.animationCallbacks.push(callback);
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        const deltaTime = this.clock.getDelta();
        const elapsedTime = this.clock.getElapsedTime();
        
        // Update controls
        this.controls.update();
        
        // Call animation callbacks
        for (const callback of this.animationCallbacks) {
            callback(deltaTime, elapsedTime);
        }
        
        // Render
        this.renderer.render(this.scene, this.camera);
    }
    
    onResize() {
        // Update camera
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        
        // Update renderer
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    }
    
    // Raycasting for click detection
    getIntersects(mouse, objects) {
        const raycaster = new THREE.Raycaster();
        raycaster.setFromCamera(mouse, this.camera);
        return raycaster.intersectObjects(objects, true);
    }
}
