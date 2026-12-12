import { readFileSync } from 'node:fs';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const manifest = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const vite = await createServer({ server: { middlewareMode: true, ws: false }, appType: 'custom' });
try {
  const pages = {};
  for (const page of manifest.pages) {
    const { default: Component } = await vite.ssrLoadModule(`/${page.component}`);
    pages[page.page] = renderToStaticMarkup(React.createElement(Component));
  }
  process.stdout.write(JSON.stringify(pages));
} finally {
  await vite.close();
}
