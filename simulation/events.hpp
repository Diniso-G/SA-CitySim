#pragma once

#include "city.hpp"

class Events {
    public:
    enum class ScenarioType {
        None = 0, PowerStationFailure = 1, WaterPipelineFailure = 2, RoadClosure = 3,
        PopulationGrowthSurge = 4
    };

    static void apply(City& city, ScenarioType type);

    private:

    static constexpr double POWER_FAILURE_CAPACITY_MULTIPLIER = 0.6;
    static constexpr double PIPELINE_FAILURE_CAPACITY_MULTIPLIER = 0.5;
    static constexpr int ROAD_CLOSURE_INDEX = 2;

    static constexpr double ROAD_CLOSURE_CAPACITY = 500.0;
    static constexpr double POPULATION_SURGE_GROWTH_RATE = 0.05;

};
