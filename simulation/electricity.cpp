#include "electricity.hpp"
#include <algorithm>

Electricity::Electricity(double capacityMW) : capacityMW_(capacityMW), demandMW_(0.0) {}

void Electricity::updateDemand(double demandMW) {
    demandMW_ = demandMW;
}

double Electricity::getCapacityMW() const {
    return capacityMW_;
}

double Electricity::getDemandMW() const {
    return demandMW_;
}

double Electricity::getDeficitMW() const {
    return std::max(0.0, demandMW_ - capacityMW_);
}

bool Electricity::isOverloaded() const {
    return demandMW_ > capacityMW_;
}

void Electricity::setCapacityMW(double capacityMW) {
    capacityMW_ = capacityMW;
}