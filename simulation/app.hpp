#pragma once

#include <emscripten/emscripten.h>

extern "C" {
    EMSCRIPTEN_KEEPALIVE void app_start();
    EMSCRIPTEN_KEEPALIVE void app_step();
    EMSCRIPTEN_KEEPALIVE void app_step_years(int numYears);
    EMSCRIPTEN_KEEPALIVE void app_reset();

    EMSCRIPTEN_KEEPALIVE long app_get_population();
    EMSCRIPTEN_KEEPALIVE int app_get_year();

    EMSCRIPTEN_KEEPALIVE double app_get_water_demand();
    EMSCRIPTEN_KEEPALIVE double app_get_electricity_demand();
    //EMSCRIPTEN_KEEPALIVE double app_get_traffic_load();

    EMSCRIPTEN_KEEPALIVE double app_get_electricity_capacity();
    EMSCRIPTEN_KEEPALIVE double app_get_electricity_deficit();
    EMSCRIPTEN_KEEPALIVE int app_is_electricity_overloaded();

    EMSCRIPTEN_KEEPALIVE double app_get_water_capacity();
    EMSCRIPTEN_KEEPALIVE double app_get_water_deficit();
    EMSCRIPTEN_KEEPALIVE int app_is_water_overloaded();

    EMSCRIPTEN_KEEPALIVE double app_get_school_demand();
    EMSCRIPTEN_KEEPALIVE double app_get_hospital_demand();

    EMSCRIPTEN_KEEPALIVE double app_get_school_capacity();
    EMSCRIPTEN_KEEPALIVE double app_get_school_deficit();
    EMSCRIPTEN_KEEPALIVE int app_is_school_overloaded();

    EMSCRIPTEN_KEEPALIVE double app_get_hospital_capacity();
    EMSCRIPTEN_KEEPALIVE double app_get_hospital_deficit();
    EMSCRIPTEN_KEEPALIVE int app_is_hospital_overloaded();

    EMSCRIPTEN_KEEPALIVE int app_get_road_count();
    EMSCRIPTEN_KEEPALIVE const char* app_get_road_name(int index);
    EMSCRIPTEN_KEEPALIVE double app_get_road_congestion(int index);
    EMSCRIPTEN_KEEPALIVE double app_get_average_congestion();
    EMSCRIPTEN_KEEPALIVE double app_get_max_congestion();
    EMSCRIPTEN_KEEPALIVE int app_get_most_congested_road_index();

    EMSCRIPTEN_KEEPALIVE void app_trigger_scenario(int scenarioId, int roadIndex);
    EMSCRIPTEN_KEEPALIVE double app_get_growth_rate();
}
