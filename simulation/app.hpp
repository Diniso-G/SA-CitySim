#pragma once

#include <emscripten/emscripten.h>

extern "C" {
    EMSCRIPTEN_KEEPALIVE void app_start();
    EMSCRIPTEN_KEEPALIVE void app_step();
    EMSCRIPTEN_KEEPALIVE void app_reset();

    EMSCRIPTEN_KEEPALIVE long app_get_population();
    EMSCRIPTEN_KEEPALIVE int app_get_year();
}