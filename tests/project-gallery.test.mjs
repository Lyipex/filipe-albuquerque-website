import './register-components.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const { default: ProjectCarousel } = await import('../src/components/ProjectCarousel.tsx');
const { default: FeaturedProject } = await import('../src/components/FeaturedProject.tsx');
const fixture = {
  code: 'preview', identification: 'SITE EM DESENVOLVIMENTO',
  area: 'Projeto de teste', type: 'Conceito', phrase: 'Material de teste.', concept: 'duality',
};
const render = (projects) => renderToStaticMarkup(createElement(ProjectCarousel, { projects }));

test('galeria: Arquitetura inicia em destaque, seguida por Joyce e Loja; todos podem ser selecionados', () => {
  const html = renderToStaticMarkup(createElement(FeaturedProject));
  const titles = [...html.matchAll(/<h3[^>]*>(.*?)<\/h3>/g)].map((match) => match[1]);
  assert.deepEqual(titles, ['Site de Arquitetura', 'Joyce Machado × Efeito Cazu', 'Loja Virtual Conceito']);
  const cards = [...html.matchAll(/<article[^>]*data-rank="(\d)"[^>]*>[\s\S]*?<button[^>]*aria-pressed="(true|false)"/g)];
  assert.deepEqual(cards.map((card) => [card[1], card[2]]), [['0', 'true'], ['1', 'false'], ['2', 'false']]);
  assert.doesNotMatch(html, /inert=""/);
});

test('galeria: não publica CTA comercial, detalhes inexistentes, descrições longas ou formatos pendentes', () => {
  const html = renderToStaticMarkup(createElement(FeaturedProject));
  assert.doesNotMatch(html, /Conversar sobre|Ver detalhes|href="#contato"|data-format-controls|Captura mobile|iframe|class="description"/i);
  assert.match(html, /Dualidade Criativa · conceito/);
});

test('galeria: referências e conceito tipográfico não são apresentados como capturas', () => {
  const html = renderToStaticMarkup(createElement(FeaturedProject));
  assert.equal((html.match(/Fotografia de referência, não é uma captura de site concluído/g) ?? []).length, 2);
  assert.match(html, /Composição tipográfica conceitual, não é uma captura do site/);
  assert.match(html, /Foto de referência/);
});

test('galeria: captura fornecida usa sua imagem e sua identificação, sem inventar formatos', () => {
  const html = render([{ ...fixture, image: { src: '/test-capture.jpg', alt: 'Captura do projeto em teste' } }]);
  assert.match(html, /src="\/test-capture.jpg"/);
  assert.match(html, /Captura do projeto em desenvolvimento/);
  assert.doesNotMatch(html, /Desktop|Mobile/);
});

test('galeria: um único projeto continua selecionável e lista vazia não gera controles', () => {
  assert.match(render([fixture]), /data-count="1"/);
  assert.match(render([fixture]), /aria-pressed="true"/);
  assert.equal(render([]), '');
});
