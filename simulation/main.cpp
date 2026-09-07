#include <iostream>
#include "simulation.hpp"

int main() {
    City cityOfGwabs("Gwabs", 100000, 0.02);
    Simulation sim(2026, cityOfGwabs);

    std::cout << "Year " << sim.getCurrentYear() << " - Population: " << sim.getPopulation() << "\n";

    while (sim.getCurrentYear() < 2030) {
        sim.stepYear();
        std::cout << "Year " << sim.getCurrentYear() << " - Population: " << sim.getPopulation() << "\n";
    }

    return 0;
}