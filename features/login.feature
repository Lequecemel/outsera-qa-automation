@ui @login
Feature: Login functionality
  As a user of the demo store
  I want to sign in
  So that I can access the inventory

  Background:
    Given I open the Sauce Demo login page

  @smoke @positive
  Scenario: Successful login with valid credentials
    When I log in with valid credentials
    Then I should see the inventory page

  @negative @regression
  Scenario Outline: Login fails with invalid credentials
    When I log in with username "<username>" and password "<password>"
    Then I should see a login error

    Examples:
      | username       | password      |
      | invalid_user   | wrong_password |
      | locked_out_user | secret_sauce   |

  @negative @regression
  Scenario: Login fails when username and password are blank
    When I submit the login form without credentials
    Then I should see a login error