@login
Feature: SauceDemo Login
  As a shopper
  I want to authenticate securely
  So that I can browse and purchase products

  Background:
    Given I am on the SauceDemo login page

  @smoke
  Scenario: Successful login with standard user
    When I login with username "standard_user" and password "secret_sauce"
    Then I should see the products page

  @regression
  Scenario Outline: Login validation errors
    When I login with username "<username>" and password "<password>"
    Then I should see login error "<error>"

    Examples:
      | username        | password       | error                                                                      |
      | locked_out_user | secret_sauce   | Epic sadface: Sorry, this user has been locked out.                        |
      | standard_user   | wrong_password | Epic sadface: Username and password do not match any user in this service |
      |                 | secret_sauce   | Epic sadface: Username is required                                         |
