#pragma once

class School {
    public:
    explicit School(double capacityStudents);

    void updateDemand(double demandStudents);

    double getCapacityStudents() const;
    double getDemandStudents() const;
    double getDeficitStudents() const;
    bool isOverloaded() const;

    void setCapacityStudents(double capacityStudents);

    private:
    double capacityStudents_, demandStudents_;
};
