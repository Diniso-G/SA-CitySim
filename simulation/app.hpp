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
    EMSCRIPTEN_KEEPALIVE double app_get_traffic_load();

    EMSCRIPTEN_KEEPALIVE double app_get_electricity_capacity();
    EMSCRIPTEN_KEEPALIVE double app_get_electricity_deficit();
    EMSCRIPTEN_KEEPALIVE int app_is_electricity_overloaded();

    EMSCRIPTEN_KEEPALIVE double app_get_water_capacity();
    EMSCRIPTEN_KEEPALIVE double app_get_water_deficit();
    EMSCRIPTEN_KEEPALIVE int app_is_water_overloaded();
}