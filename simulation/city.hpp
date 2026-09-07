#pragma once

#include <string>
#include "population.hpp"

class City {
    public:
    City(const std::string& name, long initialPopulation, double growthRate);

    void stepYear();

    const std::string& getName() const;
    long getPopulation() const;

    private:
    std::string name_;
    Population population_;
};
