import { randomUUID } from 'node:crypto';
import type { Account } from '../api/StoreApi';

/** A new account with a unique email, so parallel runs never collide. */
export function newAccount(): Account {
  return {
    name: 'Test User',
    email: `qa-${randomUUID()}@example.com`,
    password: `Pw-${randomUUID()}`,
    title: 'Mr',
    birth_date: '10',
    birth_month: '5',
    birth_year: '1995',
    firstname: 'Test',
    lastname: 'User',
    company: 'Example',
    address1: '1 Test Street',
    address2: '',
    country: 'India',
    zipcode: '560001',
    state: 'Karnataka',
    city: 'Bengaluru',
    mobile_number: '5550100000',
  };
}
