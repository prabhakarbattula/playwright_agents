# Sauce Demo Core User Operations Test Plan

## Application Overview

Functional test plan for the Sauce Demo storefront at https://www.saucedemo.com. Tests cover a typical customer's five core operations: signing in, discovering products, managing the cart, completing checkout, and signing out. Each test assumes a fresh browser context with no prior cart or authenticated session; log in with the publicly displayed standard_user / secret_sauce credentials where required. The checkout uses demonstration shipping data only.

## Test Scenarios

### 1. 1. Sign in

**Seed:** `tests/seed.spec.ts`

#### 1.1. Sign in with a valid demo account

**File:** `tests/saucedemo/authentication/valid-login.spec.ts`

**Steps:**
  1. Start from a fresh browser context and open https://www.saucedemo.com.
    - expect: The Swag Labs login form is displayed with Username, Password, and Login controls.
  2. Enter standard_user as the username and secret_sauce as the password, then select Login.
    - expect: The user is authenticated and navigated to /inventory.html.
    - expect: The Products catalog is displayed with six products.

#### 1.2. Reject invalid credentials

**File:** `tests/saucedemo/authentication/invalid-login.spec.ts`

**Steps:**
  1. Start from a fresh browser context and open https://www.saucedemo.com.
    - expect: The login form is displayed.
  2. Enter an unrecognized username and an incorrect password, then select Login.
    - expect: The user remains on the login page.
    - expect: An authentication error states that the username and password do not match any user in the service.
    - expect: The inventory page is not displayed.

### 2. 2. Discover products

**Seed:** `tests/seed.spec.ts`

#### 2.1. Sort the catalog and inspect a product

**File:** `tests/saucedemo/products/catalog-and-details.spec.ts`

**Steps:**
  1. Start fresh, sign in with standard_user / secret_sauce, and confirm the Products catalog is open.
    - expect: Six products are shown and the default sort is Name (A to Z).
  2. Select Price (low to high) from the Sort products dropdown.
    - expect: The sort selection changes to Price (low to high).
    - expect: Sauce Labs Onesie appears first and Sauce Labs Fleece Jacket appears last.
  3. Open the Sauce Labs Backpack product details.
    - expect: The detail page identifies Sauce Labs Backpack, shows its description and $29.99 price, and offers Add to cart.
  4. Select Back to products.
    - expect: The product catalog is shown again.

### 3. 3. Manage the cart

**Seed:** `tests/seed.spec.ts`

#### 3.1. Add and remove products in the cart

**File:** `tests/saucedemo/cart/add-remove-items.spec.ts`

**Steps:**
  1. Start fresh, sign in with standard_user / secret_sauce, and open the product catalog.
    - expect: The cart is initially empty.
  2. Add Sauce Labs Backpack and Sauce Labs Bike Light to the cart using their product Add to cart controls.
    - expect: The cart badge shows 2 items.
    - expect: Each added product's control changes to Remove.
  3. Open the cart.
    - expect: The cart lists Sauce Labs Backpack and Sauce Labs Bike Light, each with quantity 1.
    - expect: Continue Shopping and Checkout controls are available.
  4. Remove Sauce Labs Bike Light from the cart.
    - expect: The Bike Light is removed and the cart badge shows 1.
    - expect: Sauce Labs Backpack remains in the cart.
  5. Select Continue Shopping, then remove Sauce Labs Backpack from the catalog.
    - expect: The cart badge is cleared and the Backpack control changes back to Add to cart.
  6. Open the cart again.
    - expect: The cart is empty and no product line items remain.

### 4. 4. Checkout and place an order

**Seed:** `tests/seed.spec.ts`

#### 4.1. Validate checkout information and complete a purchase

**File:** `tests/saucedemo/checkout/complete-purchase.spec.ts`

**Steps:**
  1. Start fresh, sign in with standard_user / secret_sauce, add Sauce Labs Backpack, open the cart, and select Checkout.
    - expect: Checkout: Your Information is displayed with First Name, Last Name, Zip/Postal Code, Cancel, and Continue controls.
  2. Select Continue without entering any information.
    - expect: Checkout remains on the information page and displays the validation error First Name is required.
  3. Enter Taylor as First Name, Tester as Last Name, and 10001 as Zip/Postal Code, then select Continue.
    - expect: Checkout: Overview is displayed with the Backpack in the order.
    - expect: Payment and shipping information are shown.
    - expect: For the $29.99 Backpack, the displayed item total is $29.99, tax is $2.40, and total is $32.39.
  4. Select Finish.
    - expect: Checkout: Complete! is displayed with Thank you for your order! and the order-dispatch confirmation.
    - expect: The cart is empty.

### 5. 5. Sign out

**Seed:** `tests/seed.spec.ts`

#### 5.1. Sign out and verify protected catalog access

**File:** `tests/saucedemo/session/logout.spec.ts`

**Steps:**
  1. Start fresh, sign in with standard_user / secret_sauce, and open the product catalog.
    - expect: The signed-in Products page is displayed.
  2. Open the navigation menu and select Logout.
    - expect: The user is returned to the Swag Labs login page.
  3. Navigate directly to https://www.saucedemo.com/inventory.html.
    - expect: The signed-out user is not shown the product catalog and is redirected to the login page.
