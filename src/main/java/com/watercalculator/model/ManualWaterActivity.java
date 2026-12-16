
package com.watercalculator.model;

public class ManualWaterActivity extends WaterActivity {

    private double waterLitres;

    public ManualWaterActivity(String activityName, double waterLitres) {

        super(activityName);

        if (!Double.isFinite(waterLitres) || waterLitres <= 0) {
            throw new IllegalArgumentException(
                "Water usage must be greater than zero"
            );
        }

        this.waterLitres = waterLitres;
    }

    @Override
    public double calculateUsage() {
        return waterLitres;
    }

}
