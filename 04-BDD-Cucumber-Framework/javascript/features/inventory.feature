@inventory
Feature: SauceDemo Product Inventory
  As a logged-in shopper
  I want to browse and sort products
  So that I can find items to purchase

  Background:
    Given I am logged in as "standard_user"

  @smoke
  Scenario: Inventory shows six products
    Then I should see 6 products on the inventory page

  @regression
  Scenario: Add multiple products to cart using a data table
    When I add the following products to my cart:
      | product_slug          | product_name              |
      | sauce-labs-backpack   | Sauce Labs Backpack       |
      | sauce-labs-bike-light | Sauce Labs Bike Light     |
    Then the cart badge should show "2" items
    And the cart should contain:
      | product_name          |
      | Sauce Labs Backpack   |
      | Sauce Labs Bike Light |

  @regression
  Scenario Outline: Sort products by option
    When I sort products by "<sort_value>"
    Then the first product should be "<first_product>"

    Examples:
      | sort_value | first_product           |
      | lohi       | Sauce Labs Onesie       |
      | hilo       | Sauce Labs Fleece Jacket |
