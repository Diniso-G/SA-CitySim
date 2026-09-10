#pragma once

#include "city.hpp"

class Simulation {
    public:
    Simulation(int startYear, City city);

    void stepYear();

    void stepYears(int numYears);

    int getCurrentYear() const;
    long getPopulation() const;

    double getWaterDemandML() const;
    double getElectricityDemandMW() const;
    double getTrafficLoadPercent() const;

    double getElectricityCapacityMW() const;
    double getElectricityDeficitMW() const;
    bool isElectricityOverloaded() const;

    double getWaterCapacityML() const;
    double getWaterDeficitML() const;
    bool isWaterOverloaded() const;

    private:
    int currentYear_;
    City city_;
};

