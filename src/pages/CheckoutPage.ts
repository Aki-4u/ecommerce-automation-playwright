import type { Locator, Page } from '@playwright/test';
import { parsePrice } from '../data/products';

export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export interface Totals {
  subtotal: number;
  tax: number;
  total: number;
}

export class CheckoutPage {
  readonly error: Locator;
  readonly confirmation: Locator;

  constructor(private readonly page: Page) {
    this.error = page.getByTestId('error');
    this.confirmation = page.getByTestId('complete-header');
  }

  async fillCustomer(customer: Customer): Promise<void> {
    await this.page.getByTestId('firstName').fill(customer.firstName);
    await this.page.getByTestId('lastName').fill(customer.lastName);
    await this.page.getByTestId('postalCode').fill(customer.postalCode);
    await this.page.getByTestId('continue').click();
  }

  async totals(): Promise<Totals> {
    const read = async (id: string) => parsePrice(await this.page.getByTestId(id).innerText());
    return {
      subtotal: await read('subtotal-label'),
      tax: await read('tax-label'),
      total: await read('total-label'),
    };
  }

  async finish(): Promise<void> {
    await this.page.getByTestId('finish').click();
  }
}
