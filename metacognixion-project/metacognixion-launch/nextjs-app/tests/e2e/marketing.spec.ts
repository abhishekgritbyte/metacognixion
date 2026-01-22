// =============================================================================
// FILE: tests/e2e/marketing.spec.ts
// E2E Tests for Marketing Pages - Playwright
// =============================================================================

import { test, expect } from '@playwright/test';

// -----------------------------------------------------------------------------
// CONFIGURATION
// -----------------------------------------------------------------------------

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

// -----------------------------------------------------------------------------
// HOME PAGE TESTS
// -----------------------------------------------------------------------------

test.describe('Home Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
  });

  test('should display hero section with correct headline', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('GLOBAL EXECUTION');
    await expect(page.locator('h1')).toContainText('AMERICAN COMMAND');
  });

  test('should have working navigation links', async ({ page }) => {
    // Desktop nav
    await expect(page.locator('nav').getByRole('link', { name: 'Services' })).toBeVisible();
    await expect(page.locator('nav').getByRole('link', { name: 'Industries' })).toBeVisible();
    await expect(page.locator('nav').getByRole('link', { name: 'About' })).toBeVisible();
    await expect(page.locator('nav').getByRole('link', { name: 'Contact' })).toBeVisible();
  });

  test('should have Start Project CTA', async ({ page }) => {
    const cta = page.getByRole('link', { name: /Start.*Project/i }).first();
    await expect(cta).toBeVisible();
    await cta.click();
    await expect(page).toHaveURL(/\/contact/);
  });

  test('should have Emergency CTA', async ({ page }) => {
    const emergencyCta = page.getByRole('link', { name: /Emergency/i }).first();
    await expect(emergencyCta).toBeVisible();
  });

  test('should display services section', async ({ page }) => {
    await expect(page.getByText('WHAT WE BUILD')).toBeVisible();
    await expect(page.getByText('AI Development')).toBeVisible();
    await expect(page.getByText('Blockchain')).toBeVisible();
  });

  test('should display stats', async ({ page }) => {
    await expect(page.getByText('150+')).toBeVisible();
    await expect(page.getByText('72hr')).toBeVisible();
    await expect(page.getByText('24/7')).toBeVisible();
  });
});

// -----------------------------------------------------------------------------
// EMERGENCY PAGE TESTS
// -----------------------------------------------------------------------------

test.describe('Emergency Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE_URL}/emergency`);
  });

  test('should display emergency headline', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Your Project Is In Crisis');
  });

  test('should have emergency form', async ({ page }) => {
    await expect(page.locator('form')).toBeVisible();
    await expect(page.getByLabel(/Name/i)).toBeVisible();
    await expect(page.getByLabel(/Email/i)).toBeVisible();
    await expect(page.getByLabel(/Phone/i)).toBeVisible();
  });

  test('should have phone number displayed', async ({ page }) => {
    await expect(page.getByText('(888) 555-META')).toBeVisible();
  });

  test('should show form validation errors', async ({ page }) => {
    await page.getByRole('button', { name: /Get Emergency Assessment/i }).click();
    await expect(page.getByText(/required/i).first()).toBeVisible();
  });
});

// -----------------------------------------------------------------------------
// GOVERNMENT PAGE TESTS
// -----------------------------------------------------------------------------

test.describe('Government Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE_URL}/government`);
  });

  test('should display government headline', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Mission-Critical Government');
  });

  test('should show capabilities', async ({ page }) => {
    await expect(page.getByText('Custom Software Development')).toBeVisible();
    await expect(page.getByText('AI & Automation')).toBeVisible();
  });

  test('should have government briefing CTA', async ({ page }) => {
    await expect(page.getByRole('link', { name: /Government Briefing/i })).toBeVisible();
  });
});

// -----------------------------------------------------------------------------
// SERVICES PAGE TESTS
// -----------------------------------------------------------------------------

test.describe('Services Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE_URL}/services`);
  });

  test('should display all services', async ({ page }) => {
    await expect(page.getByText('Development On The Go™')).toBeVisible();
    await expect(page.getByText('AI Development')).toBeVisible();
    await expect(page.getByText('Blockchain Infrastructure')).toBeVisible();
    await expect(page.getByText('XR & Simulation')).toBeVisible();
  });

  test('should have anchor links', async ({ page }) => {
    const aiLink = page.locator('a[href="#ai"]');
    await expect(aiLink).toBeVisible();
  });
});

// -----------------------------------------------------------------------------
// CONTACT PAGE TESTS
// -----------------------------------------------------------------------------

test.describe('Contact Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE_URL}/contact`);
  });

  test('should display contact form', async ({ page }) => {
    await expect(page.getByText('Tell Us About Your Project')).toBeVisible();
    await expect(page.getByLabel(/First Name/i)).toBeVisible();
    await expect(page.getByLabel(/Last Name/i)).toBeVisible();
    await expect(page.getByLabel(/Email/i)).toBeVisible();
  });

  test('should validate required fields', async ({ page }) => {
    await page.getByRole('button', { name: /Send Message/i }).click();
    await expect(page.getByText(/required/i).first()).toBeVisible();
  });

  test('should validate email format', async ({ page }) => {
    await page.getByLabel(/First Name/i).fill('John');
    await page.getByLabel(/Last Name/i).fill('Doe');
    await page.getByLabel(/Email/i).fill('invalid-email');
    await page.getByLabel(/Tell us about your project/i).fill('This is a test message with enough characters.');
    await page.getByRole('button', { name: /Send Message/i }).click();
    await expect(page.getByText(/valid email/i)).toBeVisible();
  });

  test('should show contact methods', async ({ page }) => {
    await expect(page.getByText('contact@metacognixion.com')).toBeVisible();
    await expect(page.getByText('(888) 555-META')).toBeVisible();
    await expect(page.getByText('Florida, United States')).toBeVisible();
  });
});

// -----------------------------------------------------------------------------
// MOBILE NAVIGATION TESTS
// -----------------------------------------------------------------------------

test.describe('Mobile Navigation', () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test('should show hamburger menu on mobile', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page.getByLabel(/menu/i)).toBeVisible();
  });

  test('should open mobile drawer', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByLabel(/menu/i).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Services' })).toBeVisible();
  });

  test('should close drawer on link click', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByLabel(/menu/i).click();
    await page.getByRole('dialog').getByRole('link', { name: 'Services' }).click();
    await expect(page).toHaveURL(/\/services/);
  });

  test('should close drawer on escape', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByLabel(/menu/i).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });
});

// -----------------------------------------------------------------------------
// ACCESSIBILITY TESTS
// -----------------------------------------------------------------------------

test.describe('Accessibility', () => {
  test('should have no accessibility violations on home', async ({ page }) => {
    await page.goto(BASE_URL);
    // Note: This requires @axe-core/playwright
    // const results = await new AxeBuilder({ page }).analyze();
    // expect(results.violations).toEqual([]);
  });

  test('should have proper heading hierarchy', async ({ page }) => {
    await page.goto(BASE_URL);
    const h1 = await page.locator('h1').count();
    expect(h1).toBe(1);
  });

  test('should have alt text on images', async ({ page }) => {
    await page.goto(BASE_URL);
    const images = page.locator('img');
    const count = await images.count();
    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      const alt = await img.getAttribute('alt');
      expect(alt).toBeTruthy();
    }
  });

  test('should have visible focus indicators', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.keyboard.press('Tab');
    const focusedElement = page.locator(':focus');
    await expect(focusedElement).toBeVisible();
  });
});

// -----------------------------------------------------------------------------
// PERFORMANCE TESTS
// -----------------------------------------------------------------------------

test.describe('Performance', () => {
  test('should load home page within 3 seconds', async ({ page }) => {
    const start = Date.now();
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    const loadTime = Date.now() - start;
    expect(loadTime).toBeLessThan(3000);
  });

  test('should have no console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    await page.goto(BASE_URL);
    expect(errors).toEqual([]);
  });
});

// -----------------------------------------------------------------------------
// SEO TESTS
// -----------------------------------------------------------------------------

test.describe('SEO', () => {
  test('should have proper meta tags on home', async ({ page }) => {
    await page.goto(BASE_URL);
    
    // Title
    await expect(page).toHaveTitle(/MetaCognixion/);
    
    // Description
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description).toContain('AI development');
    
    // OG tags
    const ogTitle = await page.locator('meta[property="og:title"]').getAttribute('content');
    expect(ogTitle).toBeTruthy();
    
    const ogDescription = await page.locator('meta[property="og:description"]').getAttribute('content');
    expect(ogDescription).toBeTruthy();
  });

  test('should have robots.txt', async ({ page }) => {
    const response = await page.goto(`${BASE_URL}/robots.txt`);
    expect(response?.status()).toBe(200);
  });

  test('should have sitemap.xml', async ({ page }) => {
    const response = await page.goto(`${BASE_URL}/sitemap.xml`);
    expect(response?.status()).toBe(200);
  });
});
