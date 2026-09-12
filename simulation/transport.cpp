#include "transport.hpp"
#include <algorithm>

namespace {
    constexpr int CENTRAL = 0;
    constexpr int NORTH = 1;
    constexpr int SOUTH = 2;
    constexpr int EAST = 3;
    constexpr int WEST = 4;
}

Transport::Transport() {
    roads_.push_back({"Central-North Road", CENTRAL, NORTH, 9000.0, 0.0});
    roads_.push_back({"Central-South Road", CENTRAL, SOUTH, 7000.0, 0.0});
    roads_.push_back({"Central-East Road", CENTRAL, EAST, 6000.0, 0.0});
    roads_.push_back({"Central-West Road", CENTRAL, WEST, 6000.0, 0.0});
}

void Transport::updateTraffic(const std::vector<double>& vehiclesPerDistrict) {
    for (Road& road : roads_) {
        double fromVehicles = (road.fromDistrict < (int)vehiclesPerDistrict.size()) ? vehiclesPerDistrict[road.fromDistrict] : 0.0;

        double toVehicles = (road.toDistrict < (int)vehiclesPerDistrict.size()) ? vehiclesPerDistrict[road.toDistrict] : 0.0;

        road.currentVehicles = fromVehicles + toVehicles;
    }

}

void Transport::setRoadCapacity(int index, double capacityVehicles) {
    if (index >= 0 && index < static_cast<int>(roads_.size())) {
        roads_[index].capacityVehicles = capacityVehicles;
    }
}

int Transport::getRoadCount() const {
    return static_cast<int>(roads_.size());
}

const std::string& Transport::getRoadName(int index) const {
    return roads_.at(index).name;
}

double Transport::congestionPercent(const Road& road) {
    double percent = (road.currentVehicles / road.capacityVehicles) * 100.0;
    return std::min(percent, 100.0);
}

double Transport::getRoadCongestionPercent(int index) const {
    return congestionPercent(roads_.at(index));
}

double Transport::getAverageCongestionPercent() const {
    if (roads_.empty()) return 0.0;
    double total = 0.0;
    for (const Road& road : roads_) {
        total += congestionPercent(road);
    }
    return total / static_cast<double>(roads_.size());
}

double Transport::getMaxCongestionPercent() const {
    double maxPercent = 0.0;
    for (const Road& road : roads_) {
        maxPercent = std::max(maxPercent, congestionPercent(road));
    }
    return maxPercent;
}

double Transport::getRoadCapacityVehicles(int index) const {
    return roads_.at(index).capacityVehicles;
}

int Transport::getMostCongestedRoadIndex() const {
    if (roads_.empty()) return -1;
    int bestIndex = 0;
    double bestPercent = congestionPercent(roads_[0]);
    for (size_t i = 1; i < roads_.size(); ++i) {
        double percent = congestionPercent(roads_[i]);
        if (percent > bestPercent) {
            bestPercent = percent;
            bestIndex = static_cast<int>(i);
        }
    }
    return bestIndex;
}
