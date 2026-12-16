
package com.watercalculator.model;

public abstract class WaterActivity {

    private String activityName;

    public WaterActivity(String activityName) {
        this.activityName = activityName;
    }

    public String getActivityName() {
        return activityName;
    }

    // Abstract method
    public abstract double calculateUsage();

}
