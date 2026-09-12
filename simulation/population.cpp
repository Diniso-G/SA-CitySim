#include "population.hpp"

Population::Population(long initialCount, double annualGrowthRate) : count_(initialCount), growthRate_(annualGrowthRate) {}

void Population::stepYear() {

    double next = static_cast<double>(count_) * (1.0 + growthRate_);
    count_ = static_cast<long>(next + 0.5);
}

long Population::getCount() const {
    return count_;
}

double Population::getGrowthRate() const {
    return growthRate_;
}

void Population::setGrowthRate(double rate) {
    growthRate_ = rate;
}

void Population::addPeople(long additionalPeople) {
    count_ += additionalPeople;
}
