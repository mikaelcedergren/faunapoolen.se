import { test as baseTest } from '@playwright/test';
import { createHermeticPlaywrightTest } from '@mikaelcedergren/cx-framework/platform/e2e-runner';
const isolated = createHermeticPlaywrightTest(baseTest);
export { expect } from '@playwright/test';
export type * from '@playwright/test';

// Browser fixtures stay in the test harness. No API credentials, queues or outbound calls.
export const test = isolated.extend({
  page: async ({ page }, use) => {
    const packages = [
      [
        'glade',
        430000,
        'Daily dips',
        'Dagliga dopp',
        'Daglige dukkerter',
        'Bagni quotidiani',
        'Chapuzones diarios',
        'Mergulhos diários',
        'Täglich eintauchen',
        'Codzienne kąpiele',
      ],
      [
        'summer',
        1100000,
        'Swim together',
        'Bada tillsammans',
        'Bad sammen',
        'Nuotare insieme',
        'Nadar juntos',
        'Nadar em conjunto',
        'Gemeinsam schwimmen',
        'Wspólne pływanie',
      ],
      [
        'horizon',
        4400000,
        'More room',
        'Mer plats',
        'Mere plads',
        'Più spazio',
        'Más espacio',
        'Mais espaço',
        'Mehr Platz',
        'Więcej miejsca',
      ],
    ].map(([id, price, en, sv, da, it, es, pt, de, pl]) => ({
      id,
      price,
      titles: { en, sv, da, it, es, pt, de, pl },
    }));
    await page.route('**/api/packages', (route) =>
      route.fulfill({ json: { revision: 1, packages } }),
    );
    await page.route('**/api/enquiries', (route) =>
      route.fulfill({ status: 201, json: { id: route.request().postDataJSON().requestId } }),
    );
    await use(page);
  },
});
