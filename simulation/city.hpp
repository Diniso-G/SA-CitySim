#pragma once

#include <string>
#include <vector>
#include "population.hpp"
#include "electricity.hpp"
#include "water.hpp"
#include "transport.hpp"

class City {
    public:
    City(const std::string& name, long initialPopulation, double growthRate);

    void stepYear();

    const std::string& getName() const;
    long getPopulation() const;

    double getWaterDemandML() const;
    double getElectricityDemandMW() const;
    //double getTrafficLoadPercent() const;

    double getElectricityCapacityMW() const;
    double getElectricityDeficitMW() const;
    bool isElectricityOverloaded() const;

    double getWaterCapacityML() const;
    double getWaterDeficitML() const;
    bool isWaterOverloaded() const;

    void setElectricityCapacityMW(double capacityMW);
    void setWaterCapacityML(double capacityML);

    int getRoadCount() const;
    const std::string& getRoadName(int index) const;
    double getRoadCongestionPercent(int index) const;
    double getAverageCongestionPercent() const;
    double getMaxCongestionPercent() const;
    int getMostCongestedRoadIndex() const;

    private:
    std::string name_;
    Population population_;
    Electricity electricity_;
    Water water_;
    Transport transport_;

    static constexpr double WATER_PER_PERSON_ML = 0.00018;
    static constexpr double ELECTRICITY_PER_PERSON_MW = 0.0008;
    static constexpr double VEHICLE_OWNERSHIP_RATE = 0.15;
    //static constexpr double ROAD_NETWORK_CAPACITY_VEHICLES = 20000.0;

    static constexpr double INITIAL_ELECTRICITY_CAPACITY_MW = 90.0;
    static constexpr double INITIAL_WATER_CAPACITY_ML = 20.0;

    static constexpr int NUM_DISTRICTS = 5;

    std::vector<double> calculateVehiclesPerDistrict() const;
};
