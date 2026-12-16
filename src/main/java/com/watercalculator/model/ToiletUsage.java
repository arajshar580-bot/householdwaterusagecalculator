
package com.watercalculator.model;

public class ToiletUsage extends WaterActivity {

    private double litresPerFlush;
    private int flushesPerPerson;
    private int members;

    public ToiletUsage(double litresPerFlush,
                       int flushesPerPerson,
                       int members) {

        super("Toilet");

        if (!Double.isFinite(litresPerFlush) || litresPerFlush <= 0 ||
            flushesPerPerson <= 0 || members <= 0) {

            throw new IllegalArgumentException("Invalid toilet inputs");
        }

        this.litresPerFlush = litresPerFlush;
        this.flushesPerPerson = flushesPerPerson;
        this.members = members;
    }

    @Override
    public double calculateUsage() {

        return litresPerFlush * flushesPerPerson * members;

    }

}
