import { test, expect } from '@playwright/test';
import { titles, documents, notices, studentPortal } from '../src/content';

test('rotas diretas, atualização, títulos e ausência de erros de hidratação', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(`${page.url()}: ${e.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error')
      errors.push(`${page.url()}: ${message.text()}`);
  });
  for (const route of Object.keys(titles).filter(
    (path) => path !== '/matricula_aluno.php',
  )) {
    await page.goto(route);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page).toHaveTitle(`${titles[route]} – AUNI`);
    await page.reload();
    await expect(page.locator('h1')).toBeVisible();
  }
  expect(errors).toEqual([]);
});
test('layouts sem transbordamento em celular, tablet e computador', async ({
  page,
}) => {
  for (const width of [360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of [
      '/',
      '/areas.html',
      '/contato.html',
      '/editais.php',
      '/transparencia.html',
      '/cadastrese.html',
    ]) {
      await page.goto(route);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBe(true);
    }
    await page.goto('/');
    await page
      .locator('img')
      .evaluateAll((images) =>
        images.forEach((image) => image.setAttribute('loading', 'eager')),
      );
    await page.evaluate(async () => {
      await Promise.all(Array.from(document.images).map((img) => img.decode()));
      await document.fonts.ready;
    });
    await page.screenshot({
      path: `test-results/home-${width}.png`,
      fullPage: true,
    });
  }
});
test('menu móvel e galeria acessíveis por teclado', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Abrir menu' });
  await menu.click();
  await expect(page.getByRole('navigation')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  const image = page.getByRole('button', {
    name: 'Ampliar imagem 1 da galeria AUNI',
  });
  await image.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(image).toBeFocused();
});
test('documentos e editais preservam os arquivos reais', async ({
  request,
}) => {
  for (const url of [
    ...documents.map((d) => d.path),
    ...notices.map(
      (n) =>
        `/uploads/editais/${encodeURIComponent(`MOVIMENTA MINAS EDITAL ${n.id} - AUNI.pdf`)}`,
    ),
  ]) {
    const response = await request.get(url);
    expect(response.ok()).toBe(true);
    const bytes = await response.body();
    expect(bytes.subarray(0, 2).toString()).toBe(
      url.endsWith('.pdf') ? '%P' : 'PK',
    );
  }
});
test('aluno segue para o sistema externo, fornecedor permanece indisponível', async ({
  page,
}) => {
  await page.goto('/cadastrese.html');
  await expect(
    page.getByRole('link', { name: 'Acessar o sistema' }),
  ).toHaveAttribute('href', studentPortal);
  await expect(
    page.getByRole('button', { name: 'Cadastro indisponível' }),
  ).toBeDisabled();
  await page.route(`${studentPortal}**`, (route) =>
    route.fulfill({
      contentType: 'text/html',
      body: '<h1>Sistema externo interceptado pelo teste</h1>',
    }),
  );
  await page.goto('/matricula_aluno.php');
  await page.waitForURL(studentPortal);
});
test('contato exige campos e não declara mensagem entregue', async ({
  page,
}) => {
  await page.goto('/contato.html');
  await page
    .getByRole('button', { name: 'Abrir aplicativo de e-mail' })
    .click();
  expect(
    await page
      .locator('input[name=nome]')
      .evaluate((input: HTMLInputElement) => input.validity.valueMissing),
  ).toBe(true);
  await expect(
    page
      .getByRole('link', { name: 'contato@anuniao.com.br', exact: true })
      .first(),
  ).toHaveAttribute('href', 'mailto:contato@anuniao.com.br');
  await expect(page.getByRole('status')).toContainText(
    'O envio será concluído por você',
  );
});
test('HTML gerado contém conteúdo antes do JavaScript', async ({ request }) => {
  for (const path of ['/index.html', '/sobre.html', '/editais.php']) {
    const response = await request.get(path);
    expect(response.headers()['content-type']).toContain('text/html');
    expect(await response.text()).toContain('<h1');
  }
});
