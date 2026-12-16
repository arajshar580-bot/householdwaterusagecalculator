
package com.watercalculator.service;

import java.util.List;

import com.watercalculator.model.WaterActivity;

public class WaterCalculator {

    // Calculate total water consumption
    public double calculateTotal(List<WaterActivity> activities) {

        double total = 0;

        for (WaterActivity activity : activities) {

            total += activity.calculateUsage();

        }

        return total;

    }

    // Display activity-wise consumption
    public void displayUsage(List<WaterActivity> activities) {

        System.out.println("\n----- WATER USAGE REPORT -----");

        for (WaterActivity activity : activities) {

            System.out.println(
                activity.getActivityName() + ": "
                + activity.calculateUsage() + " Litres"
            );

        }

        System.out.println("------------------------------");

        System.out.println(
            "Total Consumption: "
            + calculateTotal(activities) + " Litres"
        );

    }

}
