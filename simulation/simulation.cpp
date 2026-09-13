#include "simulation.hpp"
#include "events.hpp"

Simulation::Simulation(int startYear, City city) : currentYear_(startYear), city_(city) {}

void Simulation::stepYear() {
    currentYear_ += 1;
    city_.stepYear();
}

void Simulation::stepYears(int numYears) {
    for (int i = 0; i < numYears; ++i) {
        stepYear();
    }
}

int Simulation::getCurrentYear() const {
    return currentYear_;
}

long Simulation::getPopulation() const {
    return city_.getPopulation();
}

double Simulation::getWaterDemandML() const {
    return city_.getWaterDemandML();
}

double Simulation::getElectricityDemandMW() const {
    return city_.getElectricityDemandMW();
}

double Simulation::getSchoolDemandStudents() const {
    return city_.getSchoolDemandStudents();
}

double Simulation::getHospitalDemandBeds() const {
    return city_.getHospitalDemandBeds();
}
/*
double Simulation::getTrafficLoadPercent() const {
    return city_.getTrafficLoadPercent();
}*/

double Simulation::getElectricityCapacityMW() const {
    return city_.getElectricityCapacityMW();
}

double Simulation::getElectricityDeficitMW() const {
    return city_.getElectricityDeficitMW();
}

bool Simulation::isElectricityOverloaded() const {
    return city_.isElectricityOverloaded();
}

double Simulation::getWaterCapacityML() const {
    return city_.getWaterCapacityML();
}

double Simulation::getWaterDeficitML() const {
    return city_.getWaterDeficitML();
}

bool Simulation::isWaterOverloaded() const {
    return city_.isWaterOverloaded();
}


double Simulation::getSchoolCapacityStudents() const {
    return city_.getSchoolCapacityStudents();
}

double Simulation::getSchoolDeficitStudents() const {
    return city_.getSchoolDeficitStudents();
}

bool Simulation::isSchoolOverloaded() const {
    return city_.isSchoolOverloaded();
}

double Simulation::getHospitalCapacityBeds() const {
    return city_.getHospitalCapacityBeds();
}

double Simulation::getHospitalDeficitBeds() const {
    return city_.getHospitalDeficitBeds();
}

bool Simulation::isHospitalOverloaded() const {
    return city_.isHospitalOverloaded();
}

int Simulation::getRoadCount() const {
    return city_.getRoadCount();
}

const std::string& Simulation::getRoadName(int index) const {
    return city_.getRoadName(index);
}

double Simulation::getRoadCongestionPercent(int index) const {
    return city_.getRoadCongestionPercent(index);
}

double Simulation::getAverageCongestionPercent() const {
    return city_.getAverageCongestionPercent();
}
double Simulation::getMaxCongestionPercent() const {
    return city_.getMaxCongestionPercent();
}

int Simulation::getMostCongestedRoadIndex() const {
    return city_.getMostCongestedRoadIndex();
}

void Simulation::applyScenario(int scenarioId, int roadIndex) {
    Events::apply(city_, static_cast<Events::ScenarioType>(scenarioId), roadIndex);
}

double Simulation::getGrowthRate() const {
    return city_.getGrowthRate();
}
