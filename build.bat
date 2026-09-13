@echo off
setLocal

call C:\dev\emsdk\emsdk_env.bat

set SRC_DIR=simulation
set OUT_DIR=wasm
set OUT_NAME=citysim

if not exist %OUT_DIR% mkdir %OUT_DIR%

em++ %SRC_DIR%\app.cpp %SRC_DIR%\simulation.cpp %SRC_DIR%\city.cpp %SRC_DIR%\population.cpp %SRC_DIR%\electricity.cpp %SRC_DIR%\water.cpp %SRC_DIR%\transport.cpp %SRC_DIR%\school.cpp %SRC_DIR%\hospital.cpp %SRC_DIR%\events.cpp ^
    -std=c++17 -O2 ^
    -s MODULARIZE=1 ^
    -s EXPORT_NAME="createCitySimModule" ^
    -s EXPORTED_RUNTIME_METHODS="[\"ccall\",\"cwrap\"]" ^
    -s EXPORTED_FUNCTIONS="[\"_app_start\",\"_app_step\",\"_app_reset\",\"_app_trigger_scenario\",\"_app_get_population\",\"_app_get_year\",\"_app_get_water_demand\",\"_app_get_electricity_demand\",\"_app_get_electricity_capacity\",\"_app_get_electricity_deficit\",\"_app_is_electricity_overloaded\",\"_app_get_water_capacity\",\"_app_get_water_deficit\",\"_app_is_water_overloaded\",\"_app_get_road_count\",\"_app_get_road_name\",\"_app_get_road_congestion\",\"_app_get_average_congestion\",\"_app_get_max_congestion\",\"_app_get_most_congested_road_index\",\"_app_get_school_demand\",\"_app_get_school_capacity\",\"_app_get_school_deficit\",\"_app_is_school_overloaded\",\"_app_get_hospital_demand\",\"_app_get_hospital_capacity\",\"_app_get_hospital_deficit\",\"_app_is_hospital_overloaded\",\"_app_get_growth_rate\"]" ^
    -o %OUT_DIR%\%OUT_NAME%.js

echo Built %OUT_DIR%\%OUT_NAME%.js (+ .wasm) -- serve frontend/ over HTTP and open index.html.