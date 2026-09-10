#pragma once

class Water {
    public:
    explicit Water(double capacityML);

    void updateDemand(double demandML);
    double getCapacityML() const;
    double getDemandML() const;
    double getDeficitML() const;
    bool isOverloaded() const;

    void setCapacityML(double capacityML);

    private:
    double capacityML_, demandML_;
};
