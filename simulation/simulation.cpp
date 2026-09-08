#include "simulation.hpp"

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

double Simulation::getTrafficLoadPercent() const {
    return city_.getTrafficLoadPercent();
}
