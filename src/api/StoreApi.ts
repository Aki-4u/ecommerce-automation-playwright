import type { APIRequestContext, APIResponse } from '@playwright/test';

export interface Product {
  id: number;
  name: string;
  price: string;
  brand: string;
}

export interface ApiBody {
  responseCode: number;
  message?: string;
  products?: Product[];
  user?: { name: string; email: string; city: string };
}

export type Account = Record<string, string> & { name: string; email: string; password: string; city: string };

/**
 * Client for the Automation Exercise practice API.
 * This API reports the real result in `responseCode` inside the body,
 * so tests must check that value and not only the HTTP status.
 */
export class StoreApi {
  constructor(private readonly request: APIRequestContext) {}

  private async body(response: APIResponse): Promise<ApiBody> {
    const text = await response.text();
    try {
      return JSON.parse(text) as ApiBody;
    } catch {
      throw new Error(`Expected JSON from ${response.url()} (HTTP ${response.status()}), got: ${text.slice(0, 200)}`);
    }
  }

  async products(): Promise<ApiBody> {
    return this.body(await this.request.get('/api/productsList'));
  }

  async postToProducts(): Promise<ApiBody> {
    return this.body(await this.request.post('/api/productsList'));
  }

  async search(term?: string): Promise<ApiBody> {
    const form = term === undefined ? undefined : { search_product: term };
    return this.body(await this.request.post('/api/searchProduct', { form }));
  }

  async createAccount(account: Account): Promise<ApiBody> {
    return this.body(await this.request.post('/api/createAccount', { form: account }));
  }

  async updateAccount(account: Account): Promise<ApiBody> {
    return this.body(await this.request.put('/api/updateAccount', { form: account }));
  }

  async verifyLogin(credentials: { email?: string; password?: string }): Promise<ApiBody> {
    const form = Object.fromEntries(Object.entries(credentials).filter(([, value]) => value !== undefined)) as Record<string, string>;
    return this.body(await this.request.post('/api/verifyLogin', { form }));
  }

  async userByEmail(email: string): Promise<ApiBody> {
    return this.body(await this.request.get('/api/getUserDetailByEmail', { params: { email } }));
  }

  async deleteAccount(email: string, password: string): Promise<ApiBody> {
    return this.body(await this.request.delete('/api/deleteAccount', { form: { email, password } }));
  }
}
