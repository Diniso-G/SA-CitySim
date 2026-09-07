#include "city.hpp"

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