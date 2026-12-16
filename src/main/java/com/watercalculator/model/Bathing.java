
package com.watercalculator.model;

public class Bathing extends WaterActivity {

    private double flowRate;
    private double duration;
    private int frequency;

    public Bathing(double flowRate, double duration, int frequency) {

        super("Bathing");

        if (!Double.isFinite(flowRate) || flowRate <= 0 ||
            !Double.isFinite(duration) || duration <= 0 ||
            frequency <= 0) {

            throw new IllegalArgumentException("Invalid bathing inputs");
        }

        this.flowRate = flowRate;
        this.duration = duration;
        this.frequency = frequency;
    }

    @Override
    public double calculateUsage() {

        return flowRate * duration * frequency;

    }

}
