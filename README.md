# SA-CitySim

A South African urban infrastructure in the style of a digital twin. Build up a simplified virtual city, run it forward through time, trigger "what if?" events, and watch how pressure in one system spreads to the others.

> **All data in this projecr is SIMULATED.** The city is fictional and every constant (water per person, vehicle ownership, infrastructure capacities, scenario severities) is illustrative. Nothing here represents real municipal conditions or real-world datasets.

---

## Architecture

```
HTML / CSS / JavaScriot     (UI, controls, dashboard)
        |
    Three.js                (3D visualization only)
        |
    WebAssembly             (thin C API)
        |
    C++ simulation engine   (all simulation logic)
```

- **C++** owns every calculation: population, demand, capacity, deficits, congestion, scenarios.
- **JacaScripts** sends commands to C++ and reads results back. It does no simualtion math.
- **Three.js** only receives numbers and turns them into colors, heights, and lighting. It never calculates anything.

---

## What it simulates 

**Systems**
- **Population**: compound annual growth, `P(t+1) = P(t) x (1 + growthRate)` 
- **Electricity**: demand per person vs. generation capacity, with MW deficit
- **Water**: demand per person vs. supply capacity, with ML/ day deficit
- **Transport**: a road graph (5 districts, 4 roads) with per-road congestion
- **Schools**: school-age share of the population vs. student places
- **Hospitals**: beds needed per capita vs.bed capacity

**Scenarios (14)**

| Failures and decline | Growth and investment |
| --- | --- |
| Power Station Failure | Population Growth Surge |
| Water Pipeline Failure | New Housing Development |
| Road Closure (selectable road) | New Power Station |
| Drought | New Water Reservoir |
| Flood | New Road (selectable road) |
| Economic Decline | School Construction |
| | Hospital Construction |
| | Restore Normal Growth |

Each scenario click shows a before/after readout of what changed.

--- 

## Project Structure

```
SA-CitySim/
|-- build.bat               Builds the C++ into WebAssembly
|-- README.md
|-- simulation/             C++ engine
|   |-- app.hpp/.cpp        WASM-facing C API (the only thing JS can call)
|   |-- simulation.hpp/.cpp     Clock + owns the City
|   |-- city.hpp/.cpp           Owns population and all intrastructure
|   |-- population.hpp/.cpp
|   |-- electricity.hpp/.cpp
|   |-- water.hpp/.cpp
|   |-- transport.hpp/.cpp      Road graph and congestion
|   |-- school.hpp/.cpp
|   |-- hospital.hpp/.cpp
|   |-- events.hpp/.cpp         For scenario effecrs
|-- frontend/
|   |-- index.html
|   |-- style.css
|   |-- main.js             UI wiring + WASM calls
|   |-- city3d.js           Three.js scene
|-- wasm/                   Buil output (citysim.js + citysim.wasm)
|-- data/                   Reserved for future datasets
```

---

## Requirements

- [Emscripten SDK] (https://emscripten.org/docs/getting_started/downloads.html) (`em++` available on your PATH)
- Python 3 (only used to serve the frontend locally)
- A modern browser with WebGL
- Internet access on first load: Three.js is currently loaded from CDN (jsDelivr) via an import map

## Build and run

**1. Build the WebAssembly module** (from the project root):

```bat
build.bat
```

This compiles the C++ and produces `wasm.citysim.js` and `wasm/citysims.wasm`. Re-run it whenever you change anything in `simulation/`.

**2. Serve the frontend** (WASM will not load from `file://`):

```bash
cd frontend
python -m http.server 8000
```

**3. Open** `http://localhost:8000`

Changes to `frontend/` files only need a browser refresh, with no rebuild.

---

## Using the app

- **+1 / +5 / +10 Years**: advance the simulation
- **Play / Pause**: auto-advance one year every ~0.8 seconds
- **Reset**: return to the 2026 baseline (also clears all scenario effects)
- **Scenarios panel**: trigger events,
- **3D view**: drag tp rotate, scroll to zoom
    - Building density grows with population, scryscrapers rise in the center while lower buildings spread across the oute risticts
    - Roads, power, water, school and hospital turn green, yellow or red based on real simulation state.
    - The sky runs a day/night loop

## WebAssembly API

JavaScript can only call these functions (defined in `simulation/app.cpp`). Internal classes are never exposed.

| Group | Functions |
| --- | --- |
| Control | `app_start`, `app_step`, `app_step_years`, `app_reset`, `app_trigger_scenario(id, roadIndex)` |
| City | `app_get_population`, `app_get_year`, `app_get_growth_rate` |
| Demand | `app_get_water_demand`, `app_get_electricity_demand`, `app_get_school_demand`, `app_get_hospital_demand` |
| Capacity / deficit| `app_get_{electricity,water,school,hospital}_{capacity,deficit}`, `app_is_*_overlooked` |
| Roads | `app_get_road_congestion`, `app_get_road_name`, `app_get_road_count`, `app_get_average_congestion`, `app_get_max_congestion`, `app_get_most_congested_road_index` |

When addidng a new export, update **three** places: `app.hpp`, `app.cpp`, and the `EXPORTED_FUNTIONS` list in `build.bat`. The names must match exactly.

---

## Known limitations

- **Population is split evenly across the 5 districts.** There is no per-district growth, density, or migration yet.
- **Road load = vehilces of the two districts a road connects.** There is no shortest-path routing, and a closed road does not reroute traffic into other roads.
- **Road order is a hidden coupling.** `city3d.js` assumes the road order defined in `transport.cpp` (0 = Cnetral North, 1 = Central South, 2 = Cenyral East, 3= Central West). Reordering one without the othe rwill mis-colour roads.
- **Time steps are yearly only.**
- **The day/night cycle is a standalone 60-seconds visual loop.** It is not tied to simulate time.
- **Scenario effects are permanent** until Reset (except where an inverse scenario exists).
- **Infrastructure uses simple primitive shapes** (boxes, cones, cylinders).
- **Not fully offline:** Three.js loads from CDN. Vendoring it locally would make the app work without internet.

## Roadmap

- **Next phase (in progress): visual look.** Done: skyscrapers/sprawl density, grey ground, day/night sky. Remaining: animated vehicles tied to congestion, daily time steps driving the day/night cycle more detailed infrastructe geomentry.
- **Data analysis:** CSV/JSON export, then Python for validation, statistics, and scenario comparison.
- **Backend** (FastAPI) for saved simulations, if needed.
- **Database** (PostgreSQL/MySQL) for persisted cities and runs.

## Designs principles

- Simulation and visualisation stay strictly separete.
- Models are transparent and explainable, no API or ML.
- Simulated data is always clearly distinguished from real-world data.
- Build incrementally, so every stage stays runnable.
- Keep the WASM API small and intentional.


## Diniso Gwabeni