#include "city.hpp"
#include <algorithm>

City::City(const std::string& name, long initialPopulation, double growthRate) : name_(name), population_(initialPopulation, growthRate) {}

void City::stepYear() {
    population_.stepYear();
}

const std::string& City::getName() const {
    return name_;
}

long City::getPopulation() const {
    return population_.getCount();
}

double City::getWaterDemandML() const {
    return static_cast<double>(getPopulation()) * WATER_PER_PERSON_ML;
}

double City::getElectricityDemandMW() const {
    return static_cast<double>(getPopulation()) * ELECTRICITY_PER_PERSON_MW;
}

double City::getTrafficLoadPercent() const {
    double vehicles = static_cast<double>(getPopulation()) * VEHICLE_OWNERSHIP_RATE;
    double loadPercent = (vehicles / ROAD_NETWORK_CAPACITY_VEHICLES) * 100.0;
    return std::min(loadPercent, 100.0);
}

