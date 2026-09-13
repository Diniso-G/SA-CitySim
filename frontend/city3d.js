import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';

const DISTRICT_LAYOUT = {
    Central: {x: 0, z: 0}, North: {x: 0, z: -10},
    South: {x: 0, z: 10}, East: {x: 10, z: 0}, West: {x: -10, z: 0},
};

const DAY_CYCLE_SECONDS = 60;

export class CityVisualization {
    constructor(canvasContainer) {
        this.scene = new THREE.Scene();

        this._dayBg = new THREE.Color(0x1b2740);
        this._nightBg = new THREE.Color(0x03050a);
        this._tmpColor = new THREE.Color();

        this.scene.background = this._dayBg.clone();
        this.scene.fog = new THREE.Fog(this._dayBg.getHex(), 22, 52);

        this.camera = new THREE.PerspectiveCamera(45, canvasContainer.clientWidth / canvasContainer.clientHeight, 0.1, 1000);

        this.camera.position.set(20, 18, 20);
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
        this.controls.maxDistance = 55;
        this.controls.maxPolarAngle = Math.PI / 2.1;
        this.controls.target.set(0, 0, 0);

//        this._windowTextures = {tower: this._createWindowTexture(10, 4), low: this._createWindowTexture(3, 4),};

        this._addLights();
        this._addGround();
        this._addRoads();
        this._addDistrictBuildings();
        this._addPowerPylon();
        this._addWaterTower();
        this._addSchool();
        this._addHospital();

        this._clock = new THREE.Clock();

        this._animate();
    }

    _createWindowTexture(rows, cols) {
        const size = 64;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');

        ctx.fillStyle = '#0a0c10';
        ctx.fillRect(0, 0, size, size);

        const cellW = size / cols;
        const cellH = size / rows;

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const dark = ((r * 7 + c * 13) % 5) === 0;
                ctx.fillStyle = dark ? '#0a0c10' : '#ffffff';
                const pad = cellW * 0.2;
                ctx.fillRect(c * cellW + pad, r * cellH + pad, cellW - pad * 2, cellH - pad * 2);
            }
        }

        const texture = new THREE.CanvasTexture(canvas);
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        return texture;
    }

    _addLights() {
        this.hemi = new THREE.HemisphereLight(0x8fb3ff, 0x1a2233, 0.6);
        this.scene.add(this.hemi);

        this.sunLight = new THREE.DirectionalLight(0xffffff, 1.4);
        this.sunLight.position.set(14, 26, 12);
        this.sunLight.castShadow = true;
        this.sunLight.shadow.mapSize.set(2048, 2048);
        this.sunLight.shadow.camera.left = -30;
        this.sunLight.shadow.camera.right = 30;
        this.sunLight.shadow.camera.top = 30;
        this.sunLight.shadow.camera.bottom = -30;
        this.sunLight.shadow.bias = -0.0005;
        this.scene.add(this.sunLight);
    }

    _addGround() {
        const geometry = new THREE.PlaneGeometry(50, 50);
        const material = new THREE.MeshStandardMaterial({ color: 0x4a4e55, roughness: 0.95});
        const ground = new THREE.Mesh(geometry, material);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        this.scene.add(ground);

        const grid = new THREE.GridHelper(50, 50, 0x2d3852, 0x1f2838);
        grid.position.y = 0.01;
        this.scene.add(grid);

        Object.entries(DISTRICT_LAYOUT).forEach(([name, center]) => {
            const isCentral = name === 'Central';
            const disk = new THREE.Mesh(new THREE.CircleGeometry(isCentral ? 5 : 4, 32), new THREE.MeshStandardMaterial({color: isCentral ? 0x22304a : 0x1d2739, roughness: 0.95, transparent: true, opacity: 0.6}));
            disk.rotation.x = -Math.PI / 2;
            disk.position.set(center.x, 0.015, center.z);
            disk.receiveShadow = true;
            this.scene.add(disk);
        });
    }

    _addRoads() {
        const roadDefs = [
            { from: 'Central', to: 'North'},{ from: 'Central', to: 'South'},
            { from: 'Central', to: 'East'},{ from: 'Central', to: 'West'},
        ];

        this.roadMeshes = [];
        roadDefs.forEach(({from, to}) => {
            const a = DISTRICT_LAYOUT[from];
            const b = DISTRICT_LAYOUT[to];
            const length = Math.hypot(b.x -a.x, b.z - a.z);
            const midX = (a.x + b.x) / 2;
            const midZ = (a.z + b.z) / 2;
            const angle = Math.atan2(b.z - a.z, b.x - a.x);

            const geometry = new THREE.BoxGeometry(length, 0.1, 1.4);
            const material = new THREE.MeshStandardMaterial({ color: 0x2ecc71, roughness: 0.8});
            const roadMesh = new THREE.Mesh(geometry, material);
            roadMesh.position.set(midX, 0.05, midZ);
            roadMesh.rotation.y = -angle;
            roadMesh.receiveShadow = true;
            this.scene.add(roadMesh); 
            this.roadMeshes.push(roadMesh);

            const dashLength = 0.6;
            const gapLength = 0.5;
            const dashCount = Math.floor(length / (dashLength + gapLength));
            for (let i = 0; i < dashCount; i++) {
                const dash = new THREE.Mesh(new THREE.BoxGeometry(dashLength, 0.02, 0.08), new THREE.MeshStandardMaterial({color: 0xe6ecf5, roughness: 0.5}));
                const t = (i + 0.5) / dashCount;
                const localX = -length / 2 + t * length;
                dash.position.set(localX, 0.06, 0);
                roadMesh.add(dash);
            }
        });
    }

    static _buildingColor(seed, isCentral) {
        const hue = isCentral ? 0.58 + (seed % 5) * 0.008 : 0.55 + (seed % 5) * 0.012;
        const saturation = isCentral ? 0.30 : 0.42;
        const lightness = isCentral ? 0.32 + (seed % 3) * 0.04 : 0.04 + (seed % 3) * 0.05;
        return new THREE.Color().setHSL(hue, saturation, lightness);
    }

    _addDistrictBuildings() {
        this.districtBuildings = {};

        Object.entries(DISTRICT_LAYOUT).forEach(([districtName, center]) => {
            const isCentral = districtName === 'Central';
            const ringsConfig = isCentral 
            ? [
                { count: 4, radius:2.0, unlock:1.0, minH:3.5, maxH:5.5},
                { count: 4, radius:3.2, unlock:1.6, minH:5.0, maxH:8.0},
                { count: 4, radius:4.4, unlock:2.4, minH:6.5, maxH:10.0},
              ]
            : [
                { count: 4, radius:2.0, unlock:1.0, minH:1.0, maxH:1.8},
                { count: 4, radius:3.4, unlock:1.8, minH:1.2, maxH:2.4},
              ];
            
            const footprint = isCentral ? 0.6 : 1.0;
            //const windowTexture = isCentral ? this._windowTextures.tower : this._windowTextures.low;
            const slots = [];
            let seed = 0;
            /*
            const buildingCount = districtName === 'Central' ? 5 : 3;
            const buildings = [];
            const spread = 2.2;*/

            ringsConfig.forEach((ring) => {
                for (let i = 0; i < ring.count; i++) {
                const angle = (i / ring.count) * Math.PI * 2 + (isCentral ? 0.3 : 0);
                const offsetX = Math.cos(angle) * ring.radius;
                const offsetZ = Math.sin(angle) * ring.radius;

                const heightSpread = ((seed * 37) % 10) / 10;
                const maxHeight = ring.minH + heightSpread * (ring.maxH - ring.minH);
                const unlockThreshold = ring.unlock + (i * 0.06);

               // const map = windowTexture.clone();
                //map.repeat.set(2, Math.max(1, Math.round(maxHeight / (isCentral ? 1.4 : 0.9))));

                const geometry = new THREE.BoxGeometry(footprint, 1, footprint);
                //const shade = 0x3d7dc9 + (i % 3) * 0x040404;
                const material = new THREE.MeshStandardMaterial({ color: CityVisualization._buildingColor(seed, isCentral), /*map, emissiveMap: map, emissive: new THREE.Color(0xffdca8), emissiveIntensity: 0,*/ roughness: isCentral ? 0.4 : 0.65, metalness: isCentral ? 0.2 : 0.05});
                const mesh = new THREE.Mesh(geometry, material);

                mesh.position.set(center.x + offsetX, 0.01, center.z + offsetZ);
                mesh.scale.y = 0.02;
                mesh.castShadow = true;
                mesh.receiveShadow = true;
                this.scene.add(mesh);

                const lightSeed = 0.55 + ((seed * 53) % 10) / 10 * 0.7;
                slots.push({mesh, maxHeight, unlockThreshold/*, lightSeed*/});
                seed++;
                }
            })

            this.districtBuildings[districtName] = slots;
        });
    }

    _addPowerPylon() {
        const geometry = new THREE.ConeGeometry(0.5, 3, 4);
        const material = new THREE.MeshStandardMaterial({ color: 0x2ecc71, roughness: 0.5});
        this.pylonMesh = new THREE.Mesh(geometry, material);
        this.pylonMesh.position.set(DISTRICT_LAYOUT.North.x - 3, 1.5, DISTRICT_LAYOUT.North.z);
        this.pylonMesh.castShadow = true;
        this.scene.add(this.pylonMesh);
    }

    _addWaterTower() {
        const geometry = new THREE.CylinderGeometry(0.8, 0.8, 2, 16);
        const material = new THREE.MeshStandardMaterial({ color: 0x2ecc71, roughness: 0.5});
        this.waterMesh = new THREE.Mesh(geometry, material);
        this.waterMesh.position.set(DISTRICT_LAYOUT.South.x + 3, 1, DISTRICT_LAYOUT.South.z);
        this.waterMesh.castShadow = true;
        this.scene.add(this.waterMesh);
    }

    _addSchool() {
        const geometry = new THREE.BoxGeometry(2, 1.2, 1.5);
        const material = new THREE.MeshStandardMaterial({ color: 0x2ecc71, roughness: 0.7});
        this.schoolMesh = new THREE.Mesh(geometry, material);
        this.schoolMesh.position.set(DISTRICT_LAYOUT.East.x + 3, 0.6, DISTRICT_LAYOUT.East.z - 2);
        this.schoolMesh.castShadow = true;
        this.schoolMesh.receiveShadow = true;
        this.scene.add(this.schoolMesh);
    }

    _addHospital() {
        const group = new THREE.Group();
        const material = new THREE.MeshStandardMaterial({ color: 0x2ecc71, roughness: 0.6});
        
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
        Object.values(this.districtBuildings).forEach((slots) => {
            slots.forEach(({mesh, maxHeight, unlockThreshold}) => {
                if (growthFactor >= unlockThreshold){
                    const progress = Math.min((growthFactor - unlockThreshold) / 0.6, 1);
                    const targetHeight = 0.3 + progress * maxHeight;
                    mesh.scale.y = targetHeight;
                    mesh.position.y = targetHeight / 2;
                } else {
                    mesh.scale.y = 0.02;
                    mesh.position.y = 0.01;
                }
                /*
                const targetHeight = 1 + growthFactor * (1 + (i % 3) * 0.3);
                building.scale.y = targetHeight;
                building.position.y = targetHeight / 2;*/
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

    _updateDayNightCycle(elapsedSeconds) {
        const t = (elapsedSeconds % DAY_CYCLE_SECONDS) / DAY_CYCLE_SECONDS;
        const sunAngle = t * Math.PI * 2;
        const sunHeight = Math.sin(sunAngle);
        const dayFactor = Math.max(0, sunHeight);
        const nightFactor = Math.max(0, -sunHeight);

        const orbitRadius = 25;
        this.sunLight.position.set(Math.cos(sunAngle) * orbitRadius, Math.max(Math.sin(sunAngle) * orbitRadius, 3), 12);
        this.sunLight.intensity = 0.08 + dayFactor * 1.35;
        this._tmpColor.setHex(0xffffff).lerp(new THREE.Color(0x5a72a8), nightFactor);
        this.sunLight.color.copy(this._tmpColor);

        this.hemi.intensity = 0.12 + dayFactor * 0.5;

        const bgColor = this._tmpColor.copy(this._nightBg).lerp(this._dayBg, dayFactor);
        this.scene.background.copy(bgColor);
        this.scene.fog.color.copy(bgColor);
/*
        Object.values(this.districtBuildings).forEach((slots) => {
            slots.forEach((slot) => {
                slot.mesh.material.emissiveIntensity = nightFactor * slot.lightSeed;
            });
        });*/
    }

    _animate() {
        requestAnimationFrame(() => this._animate());
        this.controls.update();
        this._updateDayNightCycle(this._clock.getElapsedTime());
        this.renderer.render(this.scene, this.camera);
    }
}
