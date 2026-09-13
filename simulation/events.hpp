#pragma once

#include "city.hpp"

class Events {
    public:
    enum class ScenarioType {
        None = 0, PowerStationFailure = 1, WaterPipelineFailure = 2, RoadClosure = 3,
        PopulationGrowthSurge = 4, Drought = 5, Flood = 6, EconomicDecline = 7,
        NewPowerStation = 8, NewWaterReservoir = 9, NewRoad = 10, SchoolConstruction = 11,
        HospitalConstruction = 12, NewHousingDevelopment = 13, RestoreNormalGrowth = 14
    };

    static void apply(City& city, ScenarioType type, int roadIndex = -1);

    static constexpr double BASELINE_GROWTH_RATE = 0.02;

    private:

    static constexpr double POWER_FAILURE_CAPACITY_MULTIPLIER = 0.6;
    static constexpr double PIPELINE_FAILURE_CAPACITY_MULTIPLIER = 0.5;
    static constexpr int ROAD_CLOSURE_INDEX = 2;

    static constexpr double ROAD_CLOSURE_CAPACITY = 500.0;
    static constexpr double POPULATION_SURGE_GROWTH_RATE = 0.05;

    static constexpr double DROUGHT_CAPACITY_MULTIPLIER = 0.7;
    static constexpr double FLOOD_ELECTRICITY_MULTIPLIER = 0.75;
    static constexpr double FLOOD_ROAD_MULTIPLIER = 0.3;

    static constexpr double NEW_ROAD_CAPACITY_BONUS = 3000.0;
    static constexpr double ECONOMIC_DECLINE_GROWTH_RATE = 0.005;
    
    static constexpr double NEW_POWER_STATION_CAPACITY_MW = 40.0;
    static constexpr double NEW_RESERVOIR_CAPACITY_ML = 8.0;
    static constexpr double NEW_SCHOOL_CAPACITY_STUDENTS = 5000.0;
    static constexpr double NEW_HOSPITAL_CAPACITY_BEDS = 100.0;
    static constexpr long NEW_HOUSING_POPULATION_INFLUX= 8000;
};
