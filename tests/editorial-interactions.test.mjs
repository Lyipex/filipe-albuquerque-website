import './register-components.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
const { default: Services } = await import('../src/components/Services.tsx');
const { default: Timeline } = await import('../src/components/ProfessionalTimeline.tsx');

test('serviços: quatro tabs com relação para painéis, apenas um selecionado e focável', () => {
  const html = renderToStaticMarkup(createElement(Services));
  for (const title of ['Desenvolvimento Web', 'Sistemas', 'Automação', 'Dados']) assert.ok(html.includes(title));
  assert.equal((html.match(/role="tab"/g) ?? []).length, 4);
  assert.equal((html.match(/role="tabpanel"/g) ?? []).length, 4);
  assert.equal((html.match(/aria-selected="true"/g) ?? []).length, 1);
  assert.equal((html.match(/inert=""/g) ?? []).length, 3);
  for (const [, target] of html.matchAll(/aria-controls="([^"]+)"/g)) assert.ok(html.includes(`id="${target}"`));
});

test('serviços: cada solução explica definição, problema e entregas sem alterar o formulário', () => {
  const html = renderToStaticMarkup(createElement(Services));
  for (const label of ['O que é', 'O problema', 'Entregas possíveis']) assert.equal(html.split(label).length - 1, 4);
  assert.ok(html.includes('análise técnica'));
  assert.doesNotMatch(html, /<form|<input|<iframe/);
});

test('trajetória: quatro marcos ordenados, expansão nativa acessível e nenhuma data fabricada', () => {
  const html = renderToStaticMarkup(createElement(Timeline));
  const titles = ['Engenharia de Produção', 'Planejamento e operações', 'Automações e dashboards', 'Engenharia digital'];
  const offsets = titles.map((title) => html.indexOf(title));
  assert.ok(offsets.every((offset, index) => offset >= 0 && (index === 0 || offset > offsets[index - 1])));
  assert.equal((html.match(/aria-expanded="true"/g) ?? []).length, 1);
  assert.equal((html.match(/aria-expanded="false"/g) ?? []).length, 3);
  assert.equal((html.match(/data-motion="reveal"/g) ?? []).length, 4);
  for (const [, target] of html.matchAll(/aria-controls="([^"]+)"/g)) assert.ok(html.includes(`id="${target}"`));
  assert.doesNotMatch(html, /\b(?:19|20)\d{2}\b/);
});
