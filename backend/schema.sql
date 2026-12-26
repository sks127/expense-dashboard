CREATE DATABASE expense_db;
USE expense_db;

CREATE TABLE expenses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(100) NOT NULL,
  amount DECIMAL(10,2) NOT NULL CHECK (amount > 0),
  category ENUM('Food','Travel','Shopping','Bills','Entertainment','Others') NOT NULL,
  payment_mode ENUM('Cash','UPI','Debit/Credit Card','Net Banking') NOT NULL,
  expense_date DATE NOT NULL,
  description VARCHAR(255)
);