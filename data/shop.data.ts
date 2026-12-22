export const shopData = {
  homeTitle: 'Automation Exercise',
  invalidLogin: {
    email: 'qa-nonexistent@example.invalid',
    password: 'invalid-password',
    error: 'Your email or password is incorrect!',
  },
  search: { keyword: 'Blue Top', expectedProduct: 'Blue Top' },
  cart: { quantity: 2, singleQuantity: 1, emptyMessage: 'Cart is empty!' },
} as const;
