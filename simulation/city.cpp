#include "city.hpp"
#include <algorithm>

City::City(const std::string& name, long initialPopulation, double growthRate) 
: name_(name), population_(initialPopulation, growthRate), electricity_(INITIAL_ELECTRICITY_CAPACITY_MW),
water_(INITIAL_WATER_CAPACITY_ML), transport_() {

    transport_.updateTraffic(calculateVehiclesPerDistrict());
}

std::vector<double> City::calculateVehiclesPerDistrict() const {
    double populationPerDistrict = static_cast<double>(getPopulation()) / NUM_DISTRICTS;
    double vehiclesPerDistrict = populationPerDistrict * VEHICLE_OWNERSHIP_RATE;
    return std::vector<double>(NUM_DISTRICTS, vehiclesPerDistrict);
}

void City::stepYear() {
    population_.stepYear();
    electricity_.updateDemand(getElectricityDemandMW());
    water_.updateDemand(getWaterDemandML());
    transport_.updateTraffic(calculateVehiclesPerDistrict());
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
/*
double City::getTrafficLoadPercent() const {
    double vehicles = static_cast<double>(getPopulation()) * VEHICLE_OWNERSHIP_RATE;
    double loadPercent = (vehicles / ROAD_NETWORK_CAPACITY_VEHICLES) * 100.0;
    return std::min(loadPercent, 100.0);
}*/

double City::getElectricityCapacityMW() const {
    return electricity_.getCapacityMW();
}

double City::getElectricityDeficitMW() const {
    return electricity_.getDeficitMW();
}

bool City::isElectricityOverloaded() const {
    return electricity_.isOverloaded();
}

double City::getWaterCapacityML() const {
    return water_.getCapacityML();
}

double City::getWaterDeficitML() const {
    return water_.getDeficitML();
}

bool City::isWaterOverloaded() const {
    return water_.isOverloaded();
}

void City::setElectricityCapacityMW(double capacityMW) {
    electricity_.setCapacityMW(capacityMW);
}

void City::setWaterCapacityML(double capacityML) {
    water_.setCapacityML(capacityML);
}

int City::getRoadCount() const {
    return transport_.getRoadCount();
}

const std::string& City::getRoadName(int index) const {
    return transport_.getRoadName(index);
}

double City::getRoadCongestionPercent(int index) const {
    return transport_.getRoadCongestionPercent(index);
}

double City::getAverageCongestionPercent() const {
    return transport_.getAverageCongestionPercent();
}

double City::getMaxCongestionPercent() const {
    return transport_.getMaxCongestionPercent();
}

int City::getMostCongestedRoadIndex() const {
    return transport_.getMostCongestedRoadIndex();
}
