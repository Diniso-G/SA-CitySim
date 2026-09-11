import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';

const DISTRICT_LAYOUT = {
    Central: {x: 0, z: 0}, North: {x: 0, z: -10},
    South: {x: 0, z: 10}, East: {x: 10, z: 0}, West: {x: -10, z:0},
};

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
        this.controls.minDistance = 10;
        this.controls.maxDistance = 50;
        this.controls.maxPolarAngle = Math.PI / 2.1;
        this.controls.target.set(0, 0, 0);

        this._addLights();
        this._addGround();
        this._addRoads();
        this._addDistrictBuildings();
        this._addPowerPylon();
        this._addWaterTower();
        this._addSchool();
        this._addHospital();

        this._animate();
    }

    _addLights() {
        const hemi = new THREE.HemisphereLight(0x8fb3ff, 0x1a2233, 0.6);
        this.scene.add(hemi);

        const sun = new THREE.DirectionalLight(0xffffff, 1.4);
        sun.position.set(14, 24, 12);
        sun.castShadow = true;
        sun.shadow.mapSize.set(2048, 2048);
        sun.shadow.camera.left = -25;
        sun.shadow.camera.right = 25;
        sun.shadow.camera.top = 25;
        sun.shadow.camera.bottom = -25;
        sun.shadow.bias = -0.0005;
        this.scene.add(sun);
    }

    _addGround() {
        const geometry = new THREE.PlaneGeometry(40, 40);
        const material = new THREE.MeshStandardMaterial({ color: 0X1a2233, roughness: 0.95});
        const ground = new THREE.Mesh(geometry, material);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        this.scene.add(ground);

        const grid = new THREE.GridHelper(40, 40, 0x2d3852, 0x1f2838);
        grid.position.y = 0.01;
        this.scene.add(grid);
    }

    _addRoads() {
        const roadDefs = [
            { from: 'Central', to: 'North'},{ from: 'Central', to: 'South'},
            { from: 'Central', to: 'East'},{ from: 'Central', to: 'West'},
        ];

        this.roadMeshes = roadDefs.map(({from, to}) => {
            const a = DISTRICT_LAYOUT[from];
            const b = DISTRICT_LAYOUT[to];
            const length = Math.hypot(b.x -a.x, b.z - a.z);
            const midX = (a.x + b.x) / 2;
            const midZ = (a.z + b.z) / 2;
            const angle = Math.atan2(b.z - a.z, b.x - a.x);

            const geometry = new THREE.BoxGeometry(length, 0.1, 1.2);
            const material = new THREE.MeshStandardMaterial({ color: 0X2ecc71, roughness: 0.8});
            const roadMesh = new THREE.Mesh(geometry, material);
            roadMesh.position.set(midX, 0.05, midZ);
            roadMesh.rotation.y = -angle;
            roadMesh.receiveShadow = true;
            this.scene.add(roadMesh); 
            return roadMesh;
        });
    }

    _addDistrictBuildings() {
        this.districtBuildings = {};

        Object.entries(DISTRICT_LAYOUT).forEach(([districtName, center]) => {
            const buildingCount = districtName === 'Central' ? 5 : 3;
            const buildings = [];
            const spread = 2.2;

            for (let i = 0; i < buildingCount; i++) {
                const angle = (i / buildingCount) * Math.PI * 2;
                const offsetX = Math.cos(angle) * spread;
                const offsetZ = Math.sin(angle) * spread;

                const geometry = new THREE.BoxGeometry(1.0, 1, 1.0);
                const shade = 0x3d7dc9 + (i % 3) * 0x040404;
                const material = new THREE.MeshStandardMaterial({ color: shade, roughness: 0.6, metalness:0.05});
                const building = new THREE.Mesh(geometry, material);

                building.position.set(center.x + offsetX, 0.5, center.z + offsetZ);
                building.castShadow = true;
                building.receiveShadow = true;
                this.scene.add(building);
                buildings.push(building);
            }

            this.districtBuildings[districtName] = buildings;
        });
    }

    _addPowerPylon() {
        const geometry = new THREE.ConeGeometry(0.5, 3, 4);
        const material = new THREE.MeshStandardMaterial({ color: 0X2ecc71, roughness: 0.5});
        this.pylonMesh = new THREE.Mesh(geometry, material);
        this.pylonMesh.position.set(DISTRICT_LAYOUT.North.x - 3, 1.5, DISTRICT_LAYOUT.North.z);
        this.pylonMesh.castShadow = true;
        this.scene.add(this.pylonMesh);
    }

    _addWaterTower() {
        const geometry = new THREE.CylinderGeometry(0.8, 0.8, 2, 16);
        const material = new THREE.MeshStandardMaterial({ color: 0X2ecc71, roughness: 0.5});
        this.waterMesh = new THREE.Mesh(geometry, material);
        this.waterMesh.position.set(DISTRICT_LAYOUT.South.x + 3, 1, DISTRICT_LAYOUT.South.z);
        this.waterMesh.castShadow = true;
        this.scene.add(this.waterMesh);
    }

    _addSchool() {
        const geometry = new THREE.BoxGeometry(2, 1.2, 1.5);
        const material = new THREE.MeshStandardMaterial({ color: 0X2ecc71, roughness: 0.7});
        this.schoolMesh = new THREE.Mesh(geometry, material);
        this.schoolMesh.position.set(DISTRICT_LAYOUT.East.x + 3, 0.6, DISTRICT_LAYOUT.East.z - 2);
        this.schoolMesh.castShadow = true;
        this.schoolMesh.receiveShadow = true;
        this.scene.add(this.schoolMesh);
    }

    _addHospital() {
        const group = new THREE.Group();
        const material = new THREE.MeshStandardMaterial({ color: 0X2ecc71, roughness: 0.6});
        
        const bar1 = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1, 0.6), material);
        const bar2 = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1, 1.8), material);
        bar1.position.y = 0.5;
        bar2.position.y = 0.5;
        group.add(bar1, bar2);

        group.position.set(DISTRICT_LAYOUT.West.x - 3, 0, DISTRICT_LAYOUT.West.z + 2);
        group.traverse((obj) => {
            if (obj.isMesh) {
                obj.castShadow = true;
                obj.receiveShadow = true;
            }
        });

        this.scene.add(group);
        this.hospitalMesh = group;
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

    static _congestionColor(percent) {
        if (percent >= 90) return 0xe74c3c;
        if (percent >= 60) return 0xf1c40f;
        return 0x2ecc71;
    }

    update(stats) {
        const growthFactor = stats.population / 100000;
        Object.values(this.districtBuildings).forEach((buildings) => {
            buildings.forEach((building, i) => {
                const targetHeight = 1 + growthFactor * (1 + (i % 3) * 0.3);
                building.scale.y = targetHeight;
                building.position.y = targetHeight / 2;
            });
        });

        if (stats.roadCongestions) {
            stats.roadCongestions.forEach((percent, i) => {
                if (this.roadMeshes[i]) {
                    this.roadMeshes[i].material.color.setHex(CityVisualization._congestionColor(percent));
                }
            });
        }
        
/*        this.roadMesh.material.color.setHex(CityVisualization._statusColor(stats.trafficPercent, 60, 90));

        this.pylonMesh.material.color.setHex(CityVisualization._statusColor(stats.electricityDemandMW, 70, 95));

        this.waterMesh.material.color.setHex(CityVisualization._statusColor(stats.waterDemandML, 14, 19));

        */

        this.pylonMesh.material.color.setHex(CityVisualization._infrastructureColor(stats.electricityOverloaded, stats.electricityUsageRatio));

        this.waterMesh.material.color.setHex(CityVisualization._infrastructureColor(stats.waterOverloaded, stats.waterUsageRatio));

        this.schoolMesh.material.color.setHex(CityVisualization._infrastructureColor(stats.schoolOverloaded, stats.schoolUsageRatio));

        const hospitalColor = CityVisualization._infrastructureColor(stats.hospitalOverloaded, stats.hospitalUsageRatio)
        this.hospitalMesh.children.forEach((child) => child.material.color.setHex(hospitalColor));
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
