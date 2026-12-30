// Public demo accounts, shown on the Sauce Demo login page. They are not secrets.
export const password = process.env.STORE_PASSWORD ?? 'secret_sauce';

export const users = {
  standard: 'standard_user',
  lockedOut: 'locked_out_user',
} as const;

export const customer = { firstName: 'Asha', lastName: 'Rao', postalCode: '560001' };
