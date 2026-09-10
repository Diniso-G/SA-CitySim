#pragma once

#include "city.hpp"
#include <string>

class Simulation {
    public:
    Simulation(int startYear, City city);

    void stepYear();

    void stepYears(int numYears);

    int getCurrentYear() const;
    long getPopulation() const;

    double getWaterDemandML() const;
    double getElectricityDemandMW() const;
   // double getTrafficLoadPercent() const;

    double getElectricityCapacityMW() const;
    double getElectricityDeficitMW() const;
    bool isElectricityOverloaded() const;

    double getWaterCapacityML() const;
    double getWaterDeficitML() const;
    bool isWaterOverloaded() const;

    int getRoadCount() const;
    const std::string& getRoadName(int index) const;
    double getRoadCongestionPercent(int index) const;
    double getAverageCongestionPercent() const;
    double getMaxCongestionPercent() const;
    int getMostCongestedRoadIndex() const;

    private:
    int currentYear_;
    City city_;
};

