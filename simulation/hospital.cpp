#include "hospital.hpp"
#include <algorithm>

Hospital::Hospital(double capacityBeds) : capacityBeds_(capacityBeds), demandBeds_(0.0) {}

void Hospital::updateDemand(double demandBeds) {
    demandBeds_ = demandBeds;
}

double Hospital::getCapacityBeds() const {
    return capacityBeds_;
}

double Hospital::getDemandBeds() const {
    return demandBeds_;
}

double Hospital::getDeficitBeds() const {
    return std::max(0.0, demandBeds_ - capacityBeds_);
}

bool Hospital::isOverloaded() const {
    return demandBeds_ > capacityBeds_;
}

void Hospital::setCapacityBeds(double capacityBeds) {
    capacityBeds_ = capacityBeds;
}
