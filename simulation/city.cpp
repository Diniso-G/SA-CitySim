#include "city.hpp"
#include <algorithm>

City::City(const std::string& name, long initialPopulation, double growthRate) 
: name_(name), population_(initialPopulation, growthRate), electricity_(INITIAL_ELECTRICITY_CAPACITY_MW),
water_(INITIAL_WATER_CAPACITY_ML), transport_(), school_(INITIAL_SCHOOL_CAPACITY_STUDENTS),
hospital_(INITIAL_HOSPITAL_CAPACITY_BEDS) {

    transport_.updateTraffic(calculateVehiclesPerDistrict());
    school_.updateDemand(getSchoolDemandStudents());
    hospital_.updateDemand(getHospitalDemandBeds());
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
    school_.updateDemand(getSchoolDemandStudents());
    hospital_.updateDemand(getHospitalDemandBeds());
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

double City::getSchoolDemandStudents() const {
    return static_cast<double>(getPopulation()) * SCHOOL_AGE_FRACTION;
}

double City::getHospitalDemandBeds() const {
    return static_cast<double>(getPopulation()) * HOSPITAL_BEDS_PER_CAPITA;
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


double City::getSchoolCapacityStudents() const {
    return school_.getCapacityStudents();
}

double City::getSchoolDeficitStudents() const {
    return school_.getDeficitStudents();
}

bool City::isSchoolOverloaded() const {
    return school_.isOverloaded();
}

double City::getHospitalCapacityBeds() const {
    return hospital_.getCapacityBeds();
}

double City::getHospitalDeficitBeds() const {
    return hospital_.getDeficitBeds();
}

bool City::isHospitalOverloaded() const {
    return hospital_.isOverloaded();
}

void City::setElectricityCapacityMW(double capacityMW) {
    electricity_.setCapacityMW(capacityMW);
}

void City::setWaterCapacityML(double capacityML) {
    water_.setCapacityML(capacityML);
}

void City::setSchoolCapacityStudents(double capacityStudents) {
    school_.setCapacityStudents(capacityStudents);
}

void City::setHospitalCapacityBeds(double capacityBeds) {
    hospital_.setCapacityBeds(capacityBeds);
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

void City::setGrowthRate(double rate) {
    population_.setGrowthRate(rate);
}

double City::getGrowthRate() const {
    return population_.getGrowthRate();
}

void City::setRoadCapacity(int index, double capacityVehicles) {
    transport_.setRoadCapacity(index, capacityVehicles);
}

double City::getRoadCapacityVehicles(int index) const {
    return transport_.getRoadCapacityVehicles(index);
}

void City::addPopulation(long additionalPeople) {
    population_.addPeople(additionalPeople);
}
