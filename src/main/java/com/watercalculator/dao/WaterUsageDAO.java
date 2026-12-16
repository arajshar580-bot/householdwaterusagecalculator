
package com.watercalculator.dao;

import com.watercalculator.database.DBConnection;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;
import java.sql.Date;

public class WaterUsageDAO {

    
public boolean saveUsage(int householdId, int activityId,
                         double litres, String notes) {

    String sql = "INSERT INTO water_usage " +
            "(household_id, activity_id, usage_date, water_litres, notes) " +
            "VALUES (?, ?, ?, ?, ?)";

    Connection connection = DBConnection.getConnection();

    if (connection == null) {
        return false;
    }

    try (connection;
         PreparedStatement statement = connection.prepareStatement(sql)) {

        statement.setInt(1, householdId);
        statement.setInt(2, activityId);
        statement.setDate(3, new Date(System.currentTimeMillis()));
        statement.setDouble(4, litres);
        statement.setString(5, notes);

        return statement.executeUpdate() > 0;

    } catch (SQLException e) {
        System.out.println("Error saving water usage!");
        e.printStackTrace();
        return false;
    }
}
}