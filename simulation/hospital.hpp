#pragma once

class Hospital {
    public:
    explicit Hospital(double capacityBeds);

    void updateDemand(double demandBeds);

    double getCapacityBeds() const;
    double getDemandBeds() const;
    double getDeficitBeds() const;
    bool isOverloaded() const;

    void setCapacityBeds(double capacityBeds);

    private:
    double capacityBeds_, demandBeds_;
};
