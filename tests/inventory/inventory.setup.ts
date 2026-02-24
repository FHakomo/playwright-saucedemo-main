import { test } from "../../src/fixtures/baseTest";

test("inventory: add 1 item to cart and check badge", async ({ CartPage, loginPage, inventoryPage, user }) => {
    await loginPage.open();
    await loginPage.login({
        ...user,
        password: user.password,
    });

    await inventoryPage.expectOpened();
    await inventoryPage.addItem("Sauce Labs Backpack");
    await inventoryPage.expectCartBadge(1);
    await inventoryPage.header.openCart();
    await CartPage.expectOpened();
    await CartPage.expectItemInCart("Sauce Labs Backpack");
});

test("inventory: add 2 items to cart and check badge", async ({ CartPage, loginPage, inventoryPage, user }) => {
    await loginPage.open();
    await loginPage.login({
        ...user,
        password: user.password,
    });

    await inventoryPage.expectOpened();
    await inventoryPage.addItem("Sauce Labs Backpack");
    await inventoryPage.addItem("Sauce Labs Bike Light");
    await inventoryPage.expectCartBadge(2);
    await inventoryPage.header.openCart();
    await CartPage.expectOpened();
    await CartPage.expectItemInCart("Sauce Labs Backpack");
    await CartPage.expectItemInCart("Sauce Labs Bike Light");
});

test("cart: 2 items, delete 1 in cart and check badge", async ({ CartPage, loginPage, inventoryPage, user }) => {
    await loginPage.open();
    await loginPage.login({
        ...user,
        password: user.password,
    });

    await inventoryPage.expectOpened();
    await inventoryPage.addItem("Sauce Labs Bike Light");
    await inventoryPage.addItem("Sauce Labs Backpack");
    await inventoryPage.expectCartBadge(2);
    await inventoryPage.header.openCart();
    await CartPage.expectOpened();
    await CartPage.expectItemInCart("Sauce Labs Backpack");
    await CartPage.expectItemInCart("Sauce Labs Bike Light");
    await CartPage.removeItem("Sauce Labs Backpack");
    await inventoryPage.expectCartBadge(1);
    await inventoryPage.takeSnapshot();
});

test("inventory: 2 items, delete 1 in inventory and check badge", async ({ CartPage, loginPage, inventoryPage, user }) => {
    await loginPage.open();
    await loginPage.login({
        ...user,
        password: user.password,
    });

    await inventoryPage.expectOpened();
    await inventoryPage.addItem("Sauce Labs Backpack");
    await inventoryPage.addItem("Sauce Labs Bike Light");
    await inventoryPage.expectCartBadge(2);
    await inventoryPage.header.openCart();
    await CartPage.expectOpened();
    await CartPage.expectItemInCart("Sauce Labs Backpack");
    await CartPage.expectItemInCart("Sauce Labs Bike Light");
    await inventoryPage.open();
    await inventoryPage.removeItem("Sauce Labs Backpack");
    await inventoryPage.expectCartBadge(1);
});

test("cart: 1 items, continue shopping and check badge", async ({ CartPage, loginPage, inventoryPage, user }) => {
    await loginPage.open();
    await loginPage.login({
        ...user,
        password: user.password,
    });

    await inventoryPage.expectOpened();
    await inventoryPage.addItem("Sauce Labs Backpack");
    await inventoryPage.expectCartBadge(1);
    await inventoryPage.header.openCart();
    await CartPage.expectOpened();
    await CartPage.expectItemInCart("Sauce Labs Backpack");
    await CartPage.continueShopping();
    await inventoryPage.expectOpened();
    await inventoryPage.expectCartBadge(1);
});

test("inventory: 1 items delete and check badge", async ({ CartPage, loginPage, inventoryPage, user }) => {
    await loginPage.open();
    await loginPage.login({
        ...user,
        password: user.password,
    });

    await inventoryPage.expectOpened();
    await inventoryPage.addItem("Sauce Labs Backpack");
    await inventoryPage.expectCartBadge(1);
    await inventoryPage.header.openCart();
    await CartPage.expectOpened();
    await CartPage.expectItemInCart("Sauce Labs Backpack");
    await CartPage.removeItem("Sauce Labs Backpack");
    await inventoryPage.open();
    await inventoryPage.expectOpened();
    await inventoryPage.expectCartBadgeNotVisible();
});