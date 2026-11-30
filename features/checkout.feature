@ui @checkout
Feature: Shopping cart checkout
  As a customer
  I want to complete a checkout
  So that I can place an order

  Background:
    Given I am logged in to Sauce Demo
    And I add the first product to the cart
    And I open the cart and start checkout

  @smoke @positive
  Scenario: Successful checkout with valid customer details
    When I complete checkout with first name "QA", last name "Tester", and postal code "06315"
    And I continue and finish the order
    Then I should see the order confirmation

  @negative @regression
  Scenario: Checkout validation for missing required information
    When I submit checkout with blank customer information
    Then I should see a checkout validation error