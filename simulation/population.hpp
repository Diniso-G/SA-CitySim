#pragma once

class Population {
    public:
    Population(long initialCount, double annualGrowthRate);

    void stepYear();

    long getCount() const;
    double getGrowthRate() const;
    void setGrowthRate(double rate);

    private:
    long count_;
    double growthRate_;
};
