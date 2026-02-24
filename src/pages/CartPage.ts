import { expect, Response, type Locator, type Page } from "@playwright/test";
import { Header } from "./components/Header";
import { BasePage } from "./BasePage";

export class CartPage extends BasePage{
    override readonly url: string = "/cart.html";

    readonly header: Header;
    readonly container: Locator;
    readonly title: Locator;

    //  UI Cart
    readonly Checkout: Locator;
    readonly items: Locator;
    readonly cartLink: Locator;
    readonly cartBadge: Locator;
    readonly continueShoppingBtn: Locator;

    constructor(page: Page) {
        super(page);

        this.header = new Header(page);

        this.container = page.locator('[data-test="cart-contents-container"]');
        this.title = page.locator('[data-test="title"]');
        this.Checkout = page.locator('[data-test="checkout"]');
        this.items = page.locator('[data-test="cart-list"]');
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.continueShoppingBtn = page.locator('[data-test="continue-shopping"]');

    }



    async open(): Promise<Response | null> {
        return await this.page.goto(this.url);
    }

    async expectOpened(): Promise<void> {
        await expect(this.page).toHaveURL(/.*\/cart\.html$/);
        await expect(this.container).toBeVisible();
        await expect(this.title).toHaveText("Your Cart");
        await this.header.expectVisible();
    }

    async expectStructure(): Promise<void> {
        await this.expectOpened();

        // Перевірка наявності посиланна на корзину в хедері
        await expect(this.cartLink).toBeVisible();

        // Перерівка кнопки Checkout
        await expect(this.Checkout).toBeVisible();

        // Стандартний кошик є пустим
        await expect(this.items).toHaveCount(0);
    }
    async expectItemInCart(itemName: string): Promise<void> {
        // const item = this.items.filter({ has: this.page.locator('[data-test="inventory-item-name"]', { hasText: itemName }) }).first();
        const item = this.items.locator('[data-test="inventory-item-name"]').getByText(itemName).first();
        await expect(item).toBeVisible();
    }
    async removeItem(itemName: string): Promise<void> {
        const item = this.items.locator('[data-test="inventory-item"]').filter({ has: this.page.locator('[data-test="inventory-item-name"]', { hasText: itemName }) }).first();
        const removeButton = item.locator(`[data-test^="remove-${itemName.replace(/\s+/g, "-").toLowerCase()}"]`);
        // const removeButton = item.locator('button:has-text("Remove")');
        await expect(removeButton).toBeVisible();
        await removeButton.click();
        await expect(item).not.toBeVisible();
    }

    async continueShopping(): Promise<void> {
        this.continueShoppingBtn.isVisible();
        await this.continueShoppingBtn.click();
        expect (this.page).toHaveURL(/.*\/inventory\.html$/);
    }
    async checkout(): Promise<void> {
        this.Checkout.isVisible();
        await this.Checkout.click();
        expect (this.page).toHaveURL(/.*\/checkout-step-one\.html$/);
    }

}