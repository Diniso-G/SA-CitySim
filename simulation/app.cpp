#include "app.hpp"
#include "simulation.hpp"
#include "city.hpp"
#include <string>

namespace {

    Simulation* g_simulation = nullptr;

    const int START_YEAR = 2026;
    const long INITIAL_POPULATION = 100000;
    const double INITIAL_GROWTH_RATE = 0.02;
}

void app_start() {
    if (g_simulation != nullptr) {
        return;
    }
    City city("Gwabs", INITIAL_POPULATION, INITIAL_GROWTH_RATE);
    g_simulation = new Simulation(START_YEAR, city);
}

void app_step() {
    if (g_simulation != nullptr) {
        g_simulation->stepYear();
    }
}

void app_step_years(int numYears) {
    if (g_simulation != nullptr) {
        g_simulation->stepYears(numYears);
    }
}

void app_trigger_scenario(int scenarioId, int roadIndex) {
    if (g_simulation != nullptr) {
        g_simulation->applyScenario(scenarioId, roadIndex);
    } 
}

void app_reset() {
    delete g_simulation;
    g_simulation = nullptr;
    app_start();
}

long app_get_population() {
    return g_simulation != nullptr ? g_simulation->getPopulation() : 0;
}

int app_get_year() {
    return g_simulation != nullptr ? g_simulation->getCurrentYear() : 0;
}

double app_get_water_demand() {
    return g_simulation != nullptr ? g_simulation->getWaterDemandML() : 0.0;
}

double app_get_electricity_demand() {
    return g_simulation != nullptr ? g_simulation->getElectricityDemandMW() : 0.0;
}
/*
double app_get_traffic_load() {
    return g_simulation != nullptr ? g_simulation->getTrafficLoadPercent() : 0.0;
}*/

double app_get_electricity_capacity() {
    return g_simulation != nullptr ? g_simulation->getElectricityCapacityMW() : 0.0;
}

double app_get_electricity_deficit() {
    return g_simulation != nullptr ? g_simulation->getElectricityDeficitMW() : 0.0;
}

int app_is_electricity_overloaded() {
    return g_simulation != nullptr && g_simulation->isElectricityOverloaded() ? 1 : 0;
}

double app_get_water_capacity() {
    return g_simulation != nullptr ? g_simulation->getWaterCapacityML() : 0.0;
}

double app_get_water_deficit() {
    return g_simulation != nullptr ? g_simulation->getWaterDeficitML() : 0.0;
}

int app_is_water_overloaded() {
    return g_simulation != nullptr && g_simulation->isWaterOverloaded() ? 1 : 0;
}

double app_get_school_demand() {
    return g_simulation != nullptr ? g_simulation->getSchoolDemandStudents() : 0.0;
}

double app_get_hospital_demand() {
    return g_simulation != nullptr ? g_simulation->getHospitalDemandBeds() : 0.0;
}

double app_get_school_capacity() {
    return g_simulation != nullptr ? g_simulation->getSchoolCapacityStudents() : 0.0;
}

double app_get_school_deficit() {
    return g_simulation != nullptr ? g_simulation->getSchoolDeficitStudents() : 0.0;
}

int app_is_school_overloaded() {
    return g_simulation != nullptr && g_simulation->isSchoolOverloaded() ? 1 : 0;
}

double app_get_hospital_capacity() {
    return g_simulation != nullptr ? g_simulation->getHospitalCapacityBeds() : 0.0;
}

double app_get_hospital_deficit() {
    return g_simulation != nullptr ? g_simulation->getHospitalDeficitBeds() : 0.0;
}

int app_is_hospital_overloaded() {
    return g_simulation != nullptr && g_simulation->isHospitalOverloaded() ? 1 : 0;
}

int app_get_road_count() {
    return g_simulation != nullptr ? g_simulation->getRoadCount() : 0;
}

const char* app_get_road_name(int index) {
    static std::string buffer;
    buffer = (g_simulation != nullptr) ? g_simulation->getRoadName(index) : "";
    return buffer.c_str();
}

double app_get_road_congestion(int index) {
    return g_simulation != nullptr ? g_simulation->getRoadCongestionPercent(index) : 0.0;
}

double app_get_average_congestion() {
    return g_simulation != nullptr ? g_simulation->getAverageCongestionPercent() : 0.0;
}

double app_get_max_congestion() {
    return g_simulation != nullptr ? g_simulation->getMaxCongestionPercent() : 0.0;
}

int app_get_most_congested_road_index() {
    return g_simulation != nullptr ? g_simulation->getMostCongestedRoadIndex() : -1;
}

double app_get_growth_rate() {
    return g_simulation != nullptr ? g_simulation->getGrowthRate() : 0.0;
}
