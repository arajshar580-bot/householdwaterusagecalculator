-- 1. Household details
CREATE TABLE households (
    household_id INT AUTO_INCREMENT PRIMARY KEY,
    household_name VARCHAR(100) NOT NULL,
    member_count INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CHECK (member_count > 0)
);

-- 2. Available water activities
CREATE TABLE activities (
    activity_id INT AUTO_INCREMENT PRIMARY KEY,
    activity_name VARCHAR(50) NOT NULL UNIQUE
);

-- 3. Daily water usage records
CREATE TABLE water_usage (
    usage_id INT AUTO_INCREMENT PRIMARY KEY,
    household_id INT NOT NULL,
    activity_id INT NOT NULL,
    usage_date DATE NOT NULL,
    water_litres DECIMAL(10,2) NOT NULL,
    notes VARCHAR(255),

    FOREIGN KEY (household_id)
        REFERENCES households(household_id),

    FOREIGN KEY (activity_id)
        REFERENCES activities(activity_id),

    CHECK (water_litres > 0)
);

INSERT INTO activities (activity_name)
VALUES
('Bathing'),
('Toilet'),
('Laundry'),
('Dishwashing'),
('Cooking'),
('Drinking'),
('Cleaning');

INSERT INTO households (household_name, member_count)
VALUES ('Sharma Family', 4);

INSERT INTO water_usage
(household_id, activity_id, usage_date, water_litres, notes)
VALUES
(1, 1, CURDATE(), 320, 'Bathing usage'),
(1, 2, CURDATE(), 120, 'Toilet usage'),
(1, 3, CURDATE(), 50, 'Laundry usage'),
(1, 4, CURDATE(), 30, 'Dishwashing usage'),
(1, 5, CURDATE(), 15, 'Cooking usage'),
(1, 6, CURDATE(), 8, 'Drinking usage'),
(1, 7, CURDATE(), 25, 'Cleaning usage');

SELECT * FROM households;

SELECT * FROM activities;

SELECT
    h.household_name,
    a.activity_name,
    w.usage_date,
    w.water_litres
FROM water_usage w
JOIN households h
    ON w.household_id = h.household_id
JOIN activities a
    ON w.activity_id = a.activity_id;

SELECT
    h.household_name,
    SUM(w.water_litres) AS total_consumption
FROM water_usage w
JOIN households h
    ON w.household_id = h.household_id
GROUP BY h.household_id, h.household_name;
