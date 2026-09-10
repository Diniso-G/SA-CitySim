#include "water.hpp"
#include <algorithm>

Water::Water(double capacityML) : capacityML_(capacityML), demandML_(0.0) {}

void Water::updateDemand(double demandML) {
    demandML_ = demandML;
}

double Water::getCapacityML() const {
    return capacityML_;
}

double Water::getDemandML() const {
    return demandML_;
}

double Water::getDeficitML() const {
    return std::max(0.0, demandML_ - capacityML_);
}

bool Water::isOverloaded() const {
    return demandML_ > capacityML_;
}

void Water::setCapacityML(double capacityML) {
    capacityML_ = capacityML;
}