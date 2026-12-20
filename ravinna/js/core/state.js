/**
 * Application state: the signed-in user, the crew, the vault, pay runs and notifications.
 */

const S = {
  v: 'home',
  mode: 'up',
  role: 'org',
  user: '',
  org: 'Halcyon Labs',
  pg: 'crew',
  err: '',
  wallet: false,
  vault: 0,
  step: -1,
  runs: [],
  rc: null,
  proof: null,
  keys: [],
  D: [
    {
      n: 'Product Design',
      m: [
        {
          n: 'Amara Okafor',
          e: 'amara@halcyon.xyz',
          w: 'Amr7kQpV3sYhT9wXbZ2cLdN4eFgJuR8mHaP6xKvD1tSq',
          r: 'Designer',
          c: 'Nigeria',
          a: 4200,
        },
      ],
    },
    {
      n: 'Engineering',
      m: [
        {
          n: 'Diego Ramos',
          e: 'diego@halcyon.xyz',
          w: '9xTfWq3KpLmZc7VbN2dRhYs5AeGjUo8H4vXnBt6QyMkE',
          r: 'Protocol engineer',
          c: 'Mexico',
          a: 6800,
        },
        {
          n: 'Tunde Bello',
          e: 'tunde@halcyon.xyz',
          w: 'Hn4vXs8BqTz2KcR9dFjWm6YpLe3UgAaQ7tNhEuV5xMyZ',
          r: 'Frontend engineer',
          c: 'Nigeria',
          a: 3900,
        },
      ],
    },
    {
      n: 'Marketing',
      m: [
        {
          n: 'Mei Lin',
          e: 'mei@halcyon.xyz',
          w: 'Kp3QzV8wXtY5cR2nBdFhLm9JsA7eUgN4xTqWy6HvDaEu',
          r: 'Community lead',
          c: 'Singapore',
          a: 3100,
        },
      ],
    },
  ],
};

const tot = () => S.D.reduce((s, d) => s + d.m.reduce((x, p) => x + p.a, 0), 0);
