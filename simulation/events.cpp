#include "events.hpp"

void Events::apply(City& city, ScenarioType type, int roadIndex) {
    const int targetRoad = (roadIndex >= 0 && roadIndex < city.getRoadCount()) ? roadIndex : ROAD_CLOSURE_INDEX;
    
    switch (type) {
        case ScenarioType::PowerStationFailure:
            city.setElectricityCapacityMW(city.getElectricityCapacityMW() * POWER_FAILURE_CAPACITY_MULTIPLIER);
            break;
        case ScenarioType::WaterPipelineFailure:
            city.setWaterCapacityML(city.getWaterCapacityML() * PIPELINE_FAILURE_CAPACITY_MULTIPLIER);
            break;
        case ScenarioType::RoadClosure:
            city.setRoadCapacity(targetRoad, ROAD_CLOSURE_CAPACITY);
            break;
        case ScenarioType::PopulationGrowthSurge:
            city.setGrowthRate(POPULATION_SURGE_GROWTH_RATE);
            break;
        case ScenarioType::Drought:
            city.setWaterCapacityML(city.getWaterCapacityML() * DROUGHT_CAPACITY_MULTIPLIER);
            break;
        case ScenarioType::Flood:
            city.setElectricityCapacityMW(city.getElectricityCapacityMW() * FLOOD_ELECTRICITY_MULTIPLIER);
            for (int i = 0; i < city.getRoadCount(); ++i) {
                double currentCapacity = city.getRoadCapacityVehicles(i);
                city.setRoadCapacity(i, currentCapacity * FLOOD_ROAD_MULTIPLIER);
            }
            break;
        case ScenarioType::EconomicDecline:
            city.setGrowthRate(ECONOMIC_DECLINE_GROWTH_RATE);
            break;
        case ScenarioType::NewPowerStation:
            city.setElectricityCapacityMW(city.getElectricityCapacityMW() + NEW_POWER_STATION_CAPACITY_MW);
            break;
        case ScenarioType::NewWaterReservoir:
            city.setWaterCapacityML(city.getWaterCapacityML() + NEW_RESERVOIR_CAPACITY_ML);
            break;
        case ScenarioType::NewRoad:
            city.setRoadCapacity(targetRoad, city.getRoadCapacityVehicles(ROAD_CLOSURE_INDEX) + NEW_ROAD_CAPACITY_BONUS);
            break;
        case ScenarioType::SchoolConstruction:
            city.setSchoolCapacityStudents(city.getSchoolCapacityStudents() + NEW_SCHOOL_CAPACITY_STUDENTS);
            break;
        case ScenarioType::HospitalConstruction:
            city.setHospitalCapacityBeds(city.getHospitalCapacityBeds() + NEW_HOSPITAL_CAPACITY_BEDS);
            break;
        case ScenarioType::NewHousingDevelopment:
            city.addPopulation(NEW_HOUSING_POPULATION_INFLUX);
            break;
        
        case ScenarioType::RestoreNormalGrowth:
            city.setGrowthRate(BASELINE_GROWTH_RATE);
            break;
        case ScenarioType::None:

        default:
            break;
    }
}
