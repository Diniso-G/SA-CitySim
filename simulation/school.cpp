#include "school.hpp"
#include <algorithm>

School::School(double capacityStudents) : capacityStudents_(capacityStudents), demandStudents_(0.0) {}

void School::updateDemand(double demandStudents) {
    demandStudents_ = demandStudents;
}

double School::getCapacityStudents() const {
    return capacityStudents_;
}

double School::getDemandStudents() const {
    return demandStudents_;
}

double School::getDeficitStudents() const {
    return std::max(0.0, demandStudents_ - capacityStudents_);
}

bool School::isOverloaded() const {
    return demandStudents_ > capacityStudents_;
}

void School::setCapacityStudents(double capacityStudents) {
    capacityStudents_ = capacityStudents;
}
