import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';

export class CityVisualization {
    constructor(canvasContainer) {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x0e1420);

        this.camera = new THREE.PerspectiveCamera(45, canvasContainer.clientWidth / canvasContainer.clientHeight, 0.1, 1000);

        this.camera.position.set(18, 16, 18);
        this.camera.lookAt(0, 0, 0);

        this.renderer = new THREE.WebGLRenderer({antialias:true});
        this.renderer.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);

        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.0;

        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        canvasContainer.appendChild(this.renderer.domElement);

        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.08;
        this.controls.minDistance = 8;
        this.controls.maxDistance = 40;
        this.controls.maxPolarAngle = Math.PI / 2.1;
        this.controls.target.set(0, 0, 0);

        this._addLights();
        this._addGround();
        this._addRoadLoop();
        this._addBuildings();
        this._addPowerPylon();
        this._addWaterTower();

        this._animate();
    }

    _addLights() {
        const hemi = new THREE.HemisphereLight(0x8fb3ff, 0x1a2233, 0.6);
        this.scene.add(hemi);

        const sun = new THREE.DirectionalLight(0xffffff, 1.4);
        sun.position.set(12, 22, 10);
        sun.castShadow = true;
        sun.shadow.mapSize.set(2048, 2048);
        sun.shadow.camera.left = -20;
        sun.shadow.camera.right = 20;
        sun.shadow.camera.top = 20;
        sun.shadow.camera.bottom = -20;
        sun.shadow.bias = -0.0005;
        this.scene.add(sun);
    }

    _addGround() {
        const geometry = new THREE.PlaneGeometry(30, 30);
        const material = new THREE.MeshStandardMaterial({ color: 0X1a2233, roughness: 0.95});
        const ground = new THREE.Mesh(geometry, material);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        this.scene.add(ground);

        const grid = new THREE.GridHelper(30, 30, 0x2d3852, 0x1f2838);
        grid.position.y = 0.01;
        this.scene.add(grid);
    }

    _addRoadLoop() {
        const geometry = new THREE.RingGeometry(9, 10, 48);
        const material = new THREE.MeshStandardMaterial({ color: 0X2ecc71, roughness: 0.8});
        this.roadMesh = new THREE.Mesh(geometry, material);
        this.roadMesh.rotation.x = -Math.PI / 2;
        this.roadMesh.position.y = 0.02;
        this.roadMesh.receiveShadow = true;
        this.scene.add(this.roadMesh); 
    }

    _addBuildings() {
        this.buildings = [];
        const positions = [
            [-4, -4], [-2, -3], [0, -4], [2, -3], 
            [4, -4], [-3, 2], [0, 3], [3, 2]
        ];

        positions.forEach(([x, z], i) => {
            const geometry = new THREE.BoxGeometry(1.2, 1, 1.2);
            const shade = 0x3d7dc9 + (i % 3) * 0x040404;
            const material = new THREE.MeshStandardMaterial({ color: shade, roughness: 0.6, metalness:0.05});
            const building = new THREE.Mesh(geometry, material);
            building.position.set(x, 0.5, z);
            building.castShadow = true;
            building.receiveShadow = true;
            this.scene.add(building);
            this.buildings.push(building);
        });
    }

    _addPowerPylon() {
        const geometry = new THREE.ConeGeometry(0.5, 3, 4);
        const material = new THREE.MeshStandardMaterial({ color: 0X2ecc71, roughness: 0.5});
        this.pylonMesh = new THREE.Mesh(geometry, material);
        this.pylonMesh.position.set(-7, 1.5, 6);
        this.pylonMesh.castShadow = true;
        this.scene.add(this.pylonMesh);
    }

    _addWaterTower() {
        const geometry = new THREE.CylinderGeometry(0.8, 0.8, 2, 16);
        const material = new THREE.MeshStandardMaterial({ color: 0X2ecc71, roughness: 0.5});
        this.waterMesh = new THREE.Mesh(geometry, material);
        this.waterMesh.position.set(7, 1, 6);
        this.waterMesh.castShadow = true;
        this.scene.add(this.waterMesh);
    }

    static _statusColor(value, warningAt, criticalAt) {
        if (value >= criticalAt) return 0xe74c3c;
        if (value >= warningAt) return 0xf1c40f;

        return 0x2ecc71;
    }

    static _infrastructureColor(isOverloaded, usageRatio) {
        if (isOverloaded) return 0xe74c3c;
        if (usageRatio >= 0.8) return 0xf1c40f;
        return 0x2ecc71;
    }

    update(stats) {
        const growthFactor = stats.population / 100000;
        this.buildings.forEach((building, i) => {
            const targetHeight = 1 + growthFactor * (1 + (i % 3) * 0.3);
            building.scale.y = targetHeight;
            building.position.y = targetHeight / 2;
        });
        
        this.roadMesh.material.color.setHex(CityVisualization._statusColor(stats.trafficPercent, 60, 90));
/*
        this.pylonMesh.material.color.setHex(CityVisualization._statusColor(stats.electricityDemandMW, 70, 95));

        this.waterMesh.material.color.setHex(CityVisualization._statusColor(stats.waterDemandML, 14, 19));

        */

        this.pylonMesh.material.color.setHex(CityVisualization._infrastructureColor(stats.electricityOverloaded, stats.electricityUsageRatio));

        this.waterMesh.material.color.setHex(CityVisualization._infrastructureColor(stats.waterOverloaded, stats.waterUsageRatio));
    }

    handleResize(canvasContainer) {
        this.camera.aspect = canvasContainer.clientWidth / canvasContainer.clientHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
    }

    _animate() {
        requestAnimationFrame(() => this._animate());
        this.controls.update();
        this.renderer.render(this.scene, this.camera);
    }
}
