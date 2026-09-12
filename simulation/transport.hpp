#pragma once

#include <string>
#include <vector>

struct Road {
    std::string name;
    int fromDistrict, toDistrict;
    double capacityVehicles, currentVehicles;
};

class Transport {
    public:
    Transport();

    void updateTraffic(const std::vector<double>& vehiclesPerDistrict);

    void setRoadCapacity(int index, double capacityVehicles);

    int getRoadCount() const;
    const std::string& getRoadName(int index) const;
    double getRoadCongestionPercent(int index) const;

    double getAverageCongestionPercent() const;
    double getMaxCongestionPercent() const;
    int getMostCongestedRoadIndex() const;

    double getRoadCapacityVehicles(int index) const;

    private:
    std::vector<Road> roads_;

    static double congestionPercent(const Road& road);
};
