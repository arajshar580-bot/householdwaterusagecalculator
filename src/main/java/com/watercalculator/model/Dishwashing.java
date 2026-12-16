
package com.watercalculator.model;

public class Dishwashing extends WaterActivity {

    private double flowRate;
    private double duration;

    public Dishwashing(double flowRate, double duration) {

        super("Dishwashing");

        if (!Double.isFinite(flowRate) || flowRate <= 0 ||
            !Double.isFinite(duration) || duration <= 0) {

            throw new IllegalArgumentException("Invalid dishwashing inputs");
        }

        this.flowRate = flowRate;
        this.duration = duration;
    }

    @Override
    public double calculateUsage() {

        return flowRate * duration;

    }

}
