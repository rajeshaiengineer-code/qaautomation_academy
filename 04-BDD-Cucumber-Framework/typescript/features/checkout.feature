@checkout
Feature: SauceDemo Checkout
  As a logged-in shopper with items in my cart
  I want to complete checkout
  So that I receive an order confirmation

  Background:
    Given I am logged in as "standard_user"
    And I have added "sauce-labs-backpack" to my cart
    And I open the cart page
    And I proceed to checkout

  @smoke @checkout
  Scenario: Complete checkout with valid shipping information
    When I submit checkout customer information:
      | First Name | Last Name | Postal Code |
      | Raj        | Tester    | 751024      |
    And I continue to the checkout overview
    And I finish the order
    Then I should see checkout confirmation "Thank you for your order!"

  @checkout @regression
  Scenario Outline: Checkout blocked without required fields
    When I submit checkout customer information:
      | First Name   | Last Name   | Postal Code   |
      | <first_name> | <last_name> | <postal_code> |
    And I continue to the checkout overview
    Then I should remain on checkout step one
    And I should see checkout error containing "<error_fragment>"

    Examples:
      | first_name | last_name | postal_code | error_fragment              |
      |            | Tester    | 751024      | Error: First Name is required |
      | Raj        |           | 751024      | Error: Last Name is required  |
