#pragma once

#include <string>
#include <vector>
#include "population.hpp"
#include "electricity.hpp"
#include "water.hpp"
#include "transport.hpp"
#include "school.hpp"
#include "hospital.hpp"

class City {
    public:
    City(const std::string& name, long initialPopulation, double growthRate);

    void stepYear();

    const std::string& getName() const;
    long getPopulation() const;

    double getWaterDemandML() const;
    double getElectricityDemandMW() const;
    //double getTrafficLoadPercent() const;

    double getSchoolDemandStudents() const;
    double getHospitalDemandBeds() const;

    double getElectricityCapacityMW() const;
    double getElectricityDeficitMW() const;
    bool isElectricityOverloaded() const;

    double getWaterCapacityML() const;
    double getWaterDeficitML() const;
    bool isWaterOverloaded() const;

    double getSchoolCapacityStudents() const;
    double getSchoolDeficitStudents() const;
    bool isSchoolOverloaded() const;

    double getHospitalCapacityBeds() const;
    double getHospitalDeficitBeds() const;
    bool isHospitalOverloaded() const;

    double getRoadCapacityVehicles(int index) const;
    void addPopulation(long additionalPeople);

    void setElectricityCapacityMW(double capacityMW);
    void setWaterCapacityML(double capacityML);

    void setSchoolCapacityStudents(double capacityStudents);
    void setHospitalCapacityBeds(double capacityBeds);

    int getRoadCount() const;
    const std::string& getRoadName(int index) const;
    double getRoadCongestionPercent(int index) const;
    double getAverageCongestionPercent() const;
    double getMaxCongestionPercent() const;
    int getMostCongestedRoadIndex() const;

    void setGrowthRate(double rate);
    double getGrowthRate() const;

    void setRoadCapacity(int index, double capacityVehicles);

    private:
    std::string name_;
    Population population_;
    Electricity electricity_;
    Water water_;
    Transport transport_;

    School school_;
    Hospital hospital_;

    static constexpr double WATER_PER_PERSON_ML = 0.00018;
    static constexpr double ELECTRICITY_PER_PERSON_MW = 0.0008;
    static constexpr double VEHICLE_OWNERSHIP_RATE = 0.15;
    //static constexpr double ROAD_NETWORK_CAPACITY_VEHICLES = 20000.0;

    static constexpr double INITIAL_ELECTRICITY_CAPACITY_MW = 90.0;
    static constexpr double INITIAL_WATER_CAPACITY_ML = 20.0;

    static constexpr int NUM_DISTRICTS = 5;

    static constexpr double INITIAL_SCHOOL_CAPACITY_STUDENTS = 21000.0;
    static constexpr double INITIAL_HOSPITAL_CAPACITY_BEDS = 280.0;
    static constexpr double SCHOOL_AGE_FRACTION = 0.22;
    static constexpr double HOSPITAL_BEDS_PER_CAPITA = 0.003;

    std::vector<double> calculateVehiclesPerDistrict() const;
};
