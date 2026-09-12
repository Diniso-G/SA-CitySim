#include "events.hpp"

void Events::apply(City& city, ScenarioType type) {
    switch (type) {
        case ScenarioType::PowerStationFailure:
            city.setElectricityCapacityMW(city.getElectricityCapacityMW() * POWER_FAILURE_CAPACITY_MULTIPLIER);
            break;
        case ScenarioType::WaterPipelineFailure:
            city.setWaterCapacityML(city.getWaterCapacityML() * PIPELINE_FAILURE_CAPACITY_MULTIPLIER);
            break;
        case ScenarioType::RoadClosure:
            city.setRoadCapacity(ROAD_CLOSURE_INDEX, ROAD_CLOSURE_CAPACITY);
            break;
        case ScenarioType::PopulationGrowthSurge:
            city.setGrowthRate(POPULATION_SURGE_GROWTH_RATE);
            break;
        case ScenarioType::None:

        default:
            break;
    }
}