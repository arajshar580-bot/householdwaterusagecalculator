
package com.watercalculator.model;

public class Household {

    private String householdName;
    private int memberCount;

    // Constructor
    public Household(String householdName, int memberCount) {
        setHouseholdName(householdName);
        setMemberCount(memberCount);
    }

    // Getter
    public String getHouseholdName() {
        return householdName;
    }

    // Setter
    public void setHouseholdName(String householdName) {

        if (householdName == null || householdName.trim().isEmpty()) {
            throw new IllegalArgumentException(
                "Household name cannot be empty"
            );
        }

        this.householdName = householdName;
    }

    // Getter
    public int getMemberCount() {
        return memberCount;
    }

    // Setter
    public void setMemberCount(int memberCount) {

        if (memberCount <= 0) {
            throw new IllegalArgumentException(
                "Member count must be greater than zero"
            );
        }

        this.memberCount = memberCount;
    }

    // Display household information
    public void displayDetails() {

        System.out.println("Household Name: " + householdName);
        System.out.println("Family Members: " + memberCount);

    }
}
