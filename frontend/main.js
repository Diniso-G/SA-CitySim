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

    const appGetSchoolDemand = Module.cwrap('app_get_school_demand', 'number', []);
    const appGetHospitalDemand = Module.cwrap('app_get_hospital_demand', 'number', []);
  
    const appGetSchoolCapacity = Module.cwrap('app_get_school_capacity', 'number', []);
    const appGetSchoolDeficit = Module.cwrap('app_get_school_deficit', 'number', []);
    const appIsSchoolOverloaded = Module.cwrap('app_is_school_overloaded', 'number', []);

    const appGetHospitalCapacity = Module.cwrap('app_get_hospital_capacity', 'number', []);
    const appGetHospitalDeficit = Module.cwrap('app_get_hospital_deficit', 'number', []);
    const appIsHospitalOverloaded = Module.cwrap('app_is_hospital_overloaded', 'number', []);

    const appGetRoadCount = Module.cwrap('app_get_road_count', 'number', []);
    const appGetRoadName = Module.cwrap('app_get_road_name', 'string', ['number']);
    const appGetRoadCongestion = Module.cwrap('app_get_road_congestion', 'number', ['number']);
    const appGetAverageCongestion = Module.cwrap('app_get_average_congestion', 'number', []);
    const appGetMaxCongestion = Module.cwrap('app_get_max_congestion', 'number', []);

    const appTriggerScenario = Module.cwrap('app_trigger_scenario', null, ['number', 'number']);
    const appGetGrowthRate = Module.cwrap('app_get_growth_rate', 'number', []);

    const yearEl = document.getElementById('year');
    const populationEl = document.getElementById('population');

    const waterEl = document.getElementById('water');
    const electricityEl = document.getElementById('electricity');
    const trafficEl = document.getElementById('traffic');

    const schoolsEl = document.getElementById('schools');
    const hospitalsEl = document.getElementById('hospitals');

    const roadSelectEl = document.getElementById('roadSelect');
    const lastScenarioPanel = document.getElementById('lastScenarioPanel');
    const lastScenarioText = document.getElementById('lastScenarioText');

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

        const schoolDemand = appGetSchoolDemand();
        const hospitalDemand = appGetHospitalDemand();

        const schoolCapacity = appGetSchoolCapacity();
        const hospitalCapacity = appGetHospitalCapacity();

        const schoolDeficit = appGetSchoolDeficit();
        const schoolOverloaded = appIsSchoolOverloaded() === 1;

        const hospitalDeficit = appGetHospitalDeficit();
        const hospitalOverloaded = appIsHospitalOverloaded() === 1;

        const averageCongestion = appGetAverageCongestion();
        const maxCongestion = appGetMaxCongestion();

        const roadCount = appGetRoadCount();
        const roadCongestions = [];

        for (let i = 0; i < roadCount; i++) {
            roadCongestions.push(appGetRoadCongestion(i));
        }

        yearEl.textContent = appGetYear();
        populationEl.textContent = population.toLocaleString();

        waterEl.textContent = waterDemandML.toFixed(1);
        electricityEl.textContent = electricityDemandMW.toFixed(1);
        trafficEl.textContent = averageCongestion.toFixed(0);

        schoolsEl.textContent = Math.round(schoolDemand).toLocaleString();
        hospitalsEl.textContent = Math.round(hospitalDemand).toLocaleString();

        cityView.update({ population, 
            electricityOverloaded, 
            electricityUsageRatio: electricityDemandMW / electricityCapacityMW, 
            waterOverloaded, 
            waterUsageRatio: waterDemandML / waterCapacityML,
            schoolOverloaded, 
            schoolUsageRatio: schoolDemand / schoolCapacity, 
            hospitalOverloaded, 
            hospitalUsageRatio: hospitalDemand / hospitalCapacity,
            roadCongestions
        });
        
        renderRoadList();
        renderEvents({ electricityOverloaded, electricityDeficitMW, waterOverloaded, waterDeficitML, maxCongestion, schoolOverloaded, schoolDeficit, hospitalOverloaded, hospitalDeficit});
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

    function renderEvents({ electricityOverloaded, electricityDeficitMW, waterOverloaded, waterDeficitML, maxCongestion, schoolOverloaded, schoolDeficit, hospitalOverloaded, hospitalDeficit}) {
        const items = [];
        if (electricityOverloaded) {
            items.push(`^ Electricity deficit: ${electricityDeficitMW.toFixed(1)} MW short of demand`);
        }
        if (waterOverloaded) {
            items.push(`^ Water deficit: ${waterDeficitML.toFixed(1)} ML/day short of demand`);
        }
        if (schoolOverloaded) {
            items.push(`^ School places short by ${Math.round(schoolDeficit).toLocaleString()} students`);
        }
        if (hospitalOverloaded) {
            items.push(`^ Hospital beds short by ${Math.round(hospitalDeficit).toLocaleString()}`);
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

    function populateRoadSelect() {
        const roadCount = appGetRoadCount();
        roadSelectEl.innerHTML = '';
        for (let i = 0; i < roadCount; i++) {
            const option = document.createElement('option');
            option.value = i;
            option.textContent = appGetRoadName(i);
            roadSelectEl.appendChild(option);
        }
    }

    function captureSnapshot() {
        return {
            population: appGetPopulation(), electricityCapacity: appGetElectricityCapacity(),
            waterCapacity: appGetWaterCapacity(), schoolCapacity: appGetSchoolCapacity(),
            hospitalCapacity: appGetHospitalCapacity(), growthRate: appGetGrowthRate(),
            roadCongestions: (() => {
                const count = appGetRoadCount();
                const arr = [];
                for (let i = 0; i < count; i++) arr.push(appGetRoadCongestion(i));
                return arr;
            })()
        };
    }

    function describeChange(label, before, after, unit, decimals = 1) {
        const diff = after - before;
        if (Math.abs(diff) < 0.001) return null;
        const arrow = diff > 0 ? 'up' : 'down';
        return `${label}: ${before.toFixed(decimals)} -> ${after.toFixed(decimals)} ${unit} (${arrow} ${Math.abs(diff).toFixed(decimals)})`;
    }

    function triggerScenario(scenarioId, scenarioLabel, roadIndex = -1) {
        const before = captureSnapshot();
        appTriggerScenario(scenarioId, roadIndex);
        const after = captureSnapshot();
        refreshDisplay();

        const changes = [];
        changes.push(describeChange('Population', before.population, after.population, 'people', 0));
        changes.push(describeChange('Electricity capacity', before.electricityCapacity, after.electricityCapacity, 'MW'));
        changes.push(describeChange('Water capacity', before.waterCapacity, after.waterCapacity, 'ML/day'));
        changes.push(describeChange('School capacity', before.schoolCapacity, after.schoolCapacity, 'students', 0));
        changes.push(describeChange('Hospital capacity', before.hospitalCapacity, after.hospitalCapacity, 'beds', 0));
        changes.push(describeChange('Growth rate', before.growthRate * 100, after.growthRate * 100, '%'));

        before.roadCongestions.forEach((beforeV, i) => {
            const afterv = after.roadCongestions[i];
            const roadName = appGetRoadName(i);
            const change = describeChange(`${roadName} congestion`, beforeV, afterv, '%', 0);
            if (change) changes.push(change);
        });

        const meaningfulChanges = changes.filter(Boolean);
        lastScenarioPanel.style.display = 'block';
        lastScenarioText.innerHTML = `<strong>${scenarioLabel}</strong> triggered.<br>` + 
            (meaningfulChanges.length > 0 
                ? meaningfulChanges.join('<br>') 
                : 'No immediate change yet.');
    }

    appStart(); 
    populateRoadSelect();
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

    const SCENARIOS = [
        {id: 'scenarioPowerFailure', scenarioId: 1, label: 'Power Station Failure'},
        {id: 'scenarioPipelineFailure', scenarioId: 2, label: 'Water Pipeline Failure'},
        {id: 'scenarioRoadClosure', scenarioId: 3, label: 'Road Closure', usesRoad: true},
        {id: 'scenarioPopulationSurge', scenarioId: 4, label: 'Population Growth Surge'},
        {id: 'scenarioDrought', scenarioId: 5, label: 'Drought'},
        {id: 'scenarioFlood', scenarioId: 6, label: 'Flood'},
        {id: 'scenarioEconomicDecline', scenarioId: 7, label: 'Economic Decline'},
        {id: 'scenarioNewPowerStation', scenarioId: 8, label: 'New Power Station'},
        {id: 'scenarioNewWaterReservoir', scenarioId: 9, label: 'New Water Reservoir'},
        {id: 'scenarioNewRoad', scenarioId: 10, label: 'New Road', usesRoad:true},
        {id: 'scenarioSchoolConstruction', scenarioId: 11, label: 'School Construction'},
        {id: 'scenarioHospitalConstruction', scenarioId: 12, label: 'Hospital Construction'},
        {id: 'scenarioNewHousing', scenarioId: 13, label: 'New Housing Development'},
        {id: 'scenarioRestoreGrowth', scenarioId: 14, label: 'Restore Normal Growth'}
    ];

    SCENARIOS.forEach(({ id }) => {
  if (!document.getElementById(id)) {
    console.error('Missing element for scenario id:', id);
  }
});

    SCENARIOS.forEach(({id, scenarioId, label, usesRoad}) => {
        document.getElementById(id).addEventListener('click', () => {
            const roadIndex = usesRoad ? parseInt(roadSelectEl.value, 10) : -1;
            triggerScenario(scenarioId, label, roadIndex);
        });
    });
    /*

    const SCENARIO_IDS = {POWER_STATION_FAILURE: 1, WATER_PIPELINE_FAILURE: 2,
        ROAD_CLOSURE: 3, POPULATION_GROWTH_SURGE: 4, DROUGHT: 5, FLOOD: 6, ECONOMIC_DECLINE: 7,
        NEW_POWER_STATION: 8, NEW_WATER_RESERVOIR: 9, NEW_ROAD: 10, SCHOOL_CONSTRUCTION: 11,
        HOSPITAL_CONSTRUCTION: 12, NEW_HOUSING_DEVELOPMENT: 13
    };

    document.getElementById('scenarioPowerFailure').addEventListener('click', () => {
        appTriggerScenario(SCENARIO_IDS.POWER_STATION_FAILURE);
        refreshDisplay();
    });

    document.getElementById('scenarioPipelineFailure').addEventListener('click', () => {
        appTriggerScenario(SCENARIO_IDS.WATER_PIPELINE_FAILURE);
        refreshDisplay();
    });

    document.getElementById('scenarioRoadClosure').addEventListener('click', () => {
        appTriggerScenario(SCENARIO_IDS.ROAD_CLOSURE);
        refreshDisplay();
    });

    document.getElementById('scenarioPopulationSurge').addEventListener('click', () => {
        appTriggerScenario(SCENARIO_IDS.POPULATION_GROWTH_SURGE);
        refreshDisplay();
    });


    document.getElementById('scenarioDrought').addEventListener('click', () => {
        appTriggerScenario(SCENARIO_IDS.DROUGHT);
        refreshDisplay();
    });

    document.getElementById('scenarioFlood').addEventListener('click', () => {
        appTriggerScenario(SCENARIO_IDS.FLOOD);
        refreshDisplay();
    });

    document.getElementById('scenarioEconomicDecline').addEventListener('click', () => {
        appTriggerScenario(SCENARIO_IDS.ECONOMIC_DECLINE);
        refreshDisplay();
    });

    document.getElementById('scenarioNewHousing').addEventListener('click', () => {
        appTriggerScenario(SCENARIO_IDS.NEW_HOUSING_DEVELOPMENT);
        refreshDisplay();
    });

    document.getElementById('scenarioNewPowerStation').addEventListener('click', () => {
        appTriggerScenario(SCENARIO_IDS.NEW_POWER_STATION);
        refreshDisplay();
    });

    document.getElementById('scenarioNewReservoir').addEventListener('click', () => {
        appTriggerScenario(SCENARIO_IDS.NEW_WATER_RESERVOIR);
        refreshDisplay();
    });

    document.getElementById('scenarioNewRoad').addEventListener('click', () => {
        appTriggerScenario(SCENARIO_IDS.NEW_ROAD);
        refreshDisplay();
    });

    document.getElementById('scenarioSchoolConstruction').addEventListener('click', () => {
        appTriggerScenario(SCENARIO_IDS.SCHOOL_CONSTRUCTION);
        refreshDisplay();
    });

    document.getElementById('scenarioHospitalConstruction').addEventListener('click', () => {
        appTriggerScenario(SCENARIO_IDS.HOSPITAL_CONSTRUCTION);
        refreshDisplay();
    });*/
});
