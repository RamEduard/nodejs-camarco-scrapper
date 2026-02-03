import test from 'node:test';
import assert from 'node:assert';
import { CamarcoParser } from './parser.js';

test('CamarcoParser should extract values and variations correctly', () => {
  const htmlContent = `
    <p>DATOS DEL MES DE DICIEMBRE</p>
    <p>El indicador de la construcción registró un incremento del 1,3 % alcanzando los 18.776,5 puntos.</p>
    <p>El indicador del costo de materiales se ubicó en 21.335,3 puntos con una variación del 2,5 %.</p>
    <p>La mano de obra alcanzó los 15.026,2 puntos con un incremento del 7,5 %.</p>
  `;
  
  const result = CamarcoParser.parse(htmlContent);
  
  assert.strictEqual(result.construccion.valor, 18776.5);
  assert.strictEqual(result.construccion.variacion, 1.3);
  
  assert.strictEqual(result.materiales.valor, 21335.3);
  assert.strictEqual(result.materiales.variacion, 2.5);
  
  assert.strictEqual(result.manoDeObra.valor, 15026.2);
  assert.strictEqual(result.manoDeObra.variacion, 7.5);
});

test('CamarcoParser should handle missing values', () => {
  const htmlContent = `DATOS DEL MES DE DICIEMBRE <p>Nada por aquí</p>`;
  const result = CamarcoParser.parse(htmlContent);
  
  assert.strictEqual(result.construccion.valor, null);
  assert.strictEqual(result.construccion.variacion, null);
});
