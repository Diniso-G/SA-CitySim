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
    const appGetTrafficLoad = Module.cwrap('app_get_traffic_load', 'number', []);

    const yearEl = document.getElementById('year');
    const populationEl = document.getElementById('population');

    const waterEl = document.getElementById('water');
    const electricityEl = document.getElementById('electricity');
    const trafficEl = document.getElementById('traffic');
    const playBtn = document.getElementById('playBtn');

    const cityView = new CityVisualization(document.getElementById('cityView'));

    let isPlaying = false;
    let playIntervalId = null;

    function refreshDisplay() {
        const population = appGetPopulation();
        const electricityDemandMW = appGetElectricityDemand();
        const waterDemandML = appGetWaterDemand();
        const trafficPercent = appGetTrafficLoad();

        yearEl.textContent = appGetYear();
        populationEl.textContent = population.toLocaleString();

        waterEl.textContent = waterDemandML.toFixed(1);
        electricityEl.textContent = electricityDemandMW.toFixed(1);
        trafficEl.textContent = trafficPercent.toFixed(0);

        cityView.update({ population, electricityDemandMW, waterDemandML, trafficPercent});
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