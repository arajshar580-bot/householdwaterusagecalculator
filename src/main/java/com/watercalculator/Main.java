
package com.watercalculator;

import java.util.ArrayList;
import java.util.List;

import com.watercalculator.model.*;
import com.watercalculator.service.WaterCalculator;
import com.watercalculator.dao.WaterUsageDAO;

public class Main {

    public static void main(String[] args) {

        // Create household
        Household household = new Household(
            "Sharma Family", 4
        );

        household.displayDetails();

        // Create activity list
        List<WaterActivity> activities = new ArrayList<>();

        activities.add(new Bathing(8, 10, 4));
        activities.add(new ToiletUsage(6, 5, 4));
        activities.add(new Laundry(50, 1));
        activities.add(new Dishwashing(5, 6));
        activities.add(new Cooking(15));
        activities.add(new Drinking(8));
        activities.add(new Cleaning(25));

        // Calculate water usage
        WaterCalculator calculator = new WaterCalculator();

        calculator.displayUsage(activities);

        double total = calculator.calculateTotal(activities);

        double perPerson = total / household.getMemberCount();

        System.out.println(
            "Per Person Consumption: " + perPerson + " Litres"
        );

        System.out.println(
            "Estimated Monthly Consumption: " + (total * 30) + " Litres"
        );

        // Save all activities to MySQL
        WaterUsageDAO dao = new WaterUsageDAO();

        int[] activityIds = {1, 2, 3, 4, 5, 6, 7};

        boolean allSaved = true;

        for (int i = 0; i < activities.size(); i++) {

            double litres = activities.get(i).calculateUsage();

            boolean saved = dao.saveUsage(
                1,
                activityIds[i],
                litres,
                "Daily household water consumption"
            );

            if (!saved) {
                allSaved = false;
                System.out.println(
                    "Failed to save activity: " + (i + 1)
                );
            }
        }

        if (allSaved) {
            System.out.println(
                "All water usage records saved successfully!"
            );
        }
    }
}
