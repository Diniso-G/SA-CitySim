import { CityVisualization } from "./city3d.js";

createCitySimModule().then((Module) => {
    const appStart = Module.cwrap('app_start', null, []);
    const appStep = Module.cwrap('app_step', null, []);
    const appStepYears = Module.cwrap('app_step_years', null, ['number']);
    const appReset = Module.cwrap('app_reset', null, []);
    const appGetPopulation = Module.cwrap('app_get_population', 'number', []);
    const appGetYear = Module.cwrap('app_get_year', 'number', []);

    const appGetWaterDemand = Module.cwrap('app_get_water_demand', 'number', []);
    const appGetElectricityDemand = Module.cwrap('app_get_electricity_demand', 'number', []);
    //const appGetTrafficLoad = Module.cwrap('app_get_traffic_load', 'number', []);

    const appGetElectricityCapacity = Module.cwrap('app_get_electricity_capacity', 'number', []);
    const appGetElectricityDeficit = Module.cwrap('app_get_electricity_deficit', 'number', []);
    const appIsElectrictyOverloaded = Module.cwrap('app_is_electricity_overloaded', 'number', []);

    const appGetWaterCapacity = Module.cwrap('app_get_water_capacity', 'number', []);
    const appGetWaterDeficit = Module.cwrap('app_get_water_deficit', 'number', []);
    const appIsWaterOverloaded = Module.cwrap('app_is_water_overloaded', 'number', []);

    const appGetRoadCount = Module.cwrap('app_get_road_count', 'number', []);
    const appGetRoadName = Module.cwrap('app_get_road_name', 'string', ['number']);
    const appGetRoadCongestion = Module.cwrap('app_get_road_congestion', 'number', ['number']);
    const appGetAverageCongestion = Module.cwrap('app_get_average_congestion', 'number', []);
    const appGetMaxCongestion = Module.cwrap('app_get_max_congestion', 'number', []);

    const yearEl = document.getElementById('year');
    const populationEl = document.getElementById('population');

    const waterEl = document.getElementById('water');
    const electricityEl = document.getElementById('electricity');
    const trafficEl = document.getElementById('traffic');
    const playBtn = document.getElementById('playBtn');
    const eventsEL = document.getElementById('events');
    const roadListEL = document.getElementById('roadList');

    const cityView = new CityVisualization(document.getElementById('cityView'));

    let isPlaying = false;
    let playIntervalId = null;

    function refreshDisplay() {
        const population = appGetPopulation();
        const electricityDemandMW = appGetElectricityDemand();
        const waterDemandML = appGetWaterDemand();
        //const trafficPercent = appGetTrafficLoad();

        const electricityCapacityMW = appGetElectricityCapacity();
        const electricityDeficitMW = appGetElectricityDeficit();
        const electricityOverloaded = appIsElectrictyOverloaded() === 1;

        const waterCapacityML = appGetWaterCapacity();
        const waterDeficitML = appGetWaterDeficit();
        const waterOverloaded = appIsWaterOverloaded() === 1;

        const averageCongestion = appGetAverageCongestion();
        const maxCongestion = appGetMaxCongestion();

        yearEl.textContent = appGetYear();
        populationEl.textContent = population.toLocaleString();

        waterEl.textContent = waterDemandML.toFixed(1);
        electricityEl.textContent = electricityDemandMW.toFixed(1);
        trafficEl.textContent = averageCongestion.toFixed(0);

        cityView.update({ population, trafficPercent:maxCongestion, electricityOverloaded, electricityUsageRatio: electricityDemandMW / electricityCapacityMW, waterOverloaded, waterUsageRatio: waterDemandML / waterCapacityML});
        
        renderRoadList();
        renderEvents({ electricityOverloaded, electricityDeficitMW, waterOverloaded, waterDeficitML, maxCongestion});
    }

    function renderRoadList() {
        const roadCount = appGetRoadCount();
        const items = [];
        for (let i = 0; i < roadCount; ++i) {
            const name = appGetRoadName(i);
            const congestion = appGetRoadCongestion(i);
            items.push(`<li><span>${name}</span><span>${congestion.toFixed(0)}%</span></li>`);
        }
        roadListEL.innerHTML = items.join('');
    }

    function renderEvents({ electricityOverloaded, electricityDeficitMW, waterOverloaded, waterDeficitML, maxCongestion}) {
        const items = [];
        if (electricityOverloaded) {
            items.push(`^ Electricity deficit: ${electricityDeficitMW.toFixed(1)} MW short of demand`);
        }
        if (waterOverloaded) {
            items.push(`^ Water deficit: ${waterDeficitML.toFixed(1)} ML/day short of demand`);
        }
        if (maxCongestion >= 90) {
            items.push(`^ Serve road congestion on atleast one route`);
        } else if (maxCongestion >= 60) {
            items.push(`^Rising traffic congestion on at least one route`);
        }
        if (items.length === 0) {
            items.push("~ All systems are stable");
        }
        eventsEL.innerHTML = items.map((text) => `<li>${text}</li>`).join('');
    }

    function stopPlaying() {
        isPlaying = false;
        playBtn.textContent = "Play";
        if (playIntervalId !== null) {
            clearInterval(playIntervalId);
            playIntervalId = null;
        }
    }

    appStart(); 
    refreshDisplay();

    document.getElementById('stepBtn').addEventListener('click', () => {
        stopPlaying();
        appStep();
        refreshDisplay();
    });

    document.getElementById('step5Btn').addEventListener('click', () => {
        stopPlaying();
        appStepYears(5);
        refreshDisplay();
    });

    document.getElementById('step10Btn').addEventListener('click', () => {
        stopPlaying();
        appStepYears(10);
        refreshDisplay();
    });

    playBtn.addEventListener('click', () => {
        if (isPlaying) {
            stopPlaying();
            return;
        }
        isPlaying = true;
        playBtn.textContent = "Pause";
        playIntervalId = setInterval(() => {
            appStep();
            refreshDisplay();
        }, 800);
    });

    document.getElementById('resetBtn').addEventListener('click', () => {
        stopPlaying();
        appReset();
        refreshDisplay();
    });
});