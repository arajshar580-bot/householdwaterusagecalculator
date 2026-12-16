
package com.watercalculator.model;

public class Laundry extends WaterActivity {

    private double litresPerLoad;
    private int numberOfLoads;

    public Laundry(double litresPerLoad, int numberOfLoads) {

        super("Laundry");

        if (!Double.isFinite(litresPerLoad) || litresPerLoad <= 0 ||
            numberOfLoads <= 0) {

            throw new IllegalArgumentException("Invalid laundry inputs");
        }

        this.litresPerLoad = litresPerLoad;
        this.numberOfLoads = numberOfLoads;
    }

    @Override
    public double calculateUsage() {

        return litresPerLoad * numberOfLoads;

    }

}
