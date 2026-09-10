#pragma once

class Electricity {
    public:
    explicit Electricity(double capacityMW);

    void updateDemand(double demandMW);
    double getCapacityMW() const;
    double getDemandMW() const;
    double getDeficitMW() const;
    bool isOverloaded() const;

    void setCapacityMW(double capacityMW);

    private:
    double capacityMW_, demandMW_;
};
