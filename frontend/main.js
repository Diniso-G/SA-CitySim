createCitySimModule().then((Module) => {
    const appStart = Module.cwrap('app_start', null, []);
    const appStep = Module.cwrap('app_step', null, []);
    const appReset = Module.cwrap('app_reset', null, []);
    const appGetPopulation = Module.cwrap('app_get_population', 'number', []);
    const appGetYear = Module.cwrap('app_get_year', 'number', []);

    const yearEl = document.getElementById('year');
    const populationEl = document.getElementById('population');

    function refreshDisplay() {
        yearEl.textContent = appGetYear();
        populationEl.textContent = appGetPopulation().toLocaleString();
    }

    appStart();
    refreshDisplay();

    document.getElementById('stepBtn').addEventListener('click', () => {
        appStep();
        refreshDisplay();
    });

    document.getElementById('resetBtn').addEventListener('click', () => {
        appReset();
        refreshDisplay();
    });
});