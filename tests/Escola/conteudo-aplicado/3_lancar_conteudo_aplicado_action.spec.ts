import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  lancarConteudoAplicado,
  validarDadosConteudoAplicado,
  type ConteudoAplicadoLancamentoDados,
} from '../../../src/actions';
import { loginSge } from '../../../src/helpers';

test('unidade escolar lança Conteúdo Aplicado na turma', async ({ page }) => {
  test.setTimeout(120000);
  const dados = JSON.parse(readFileSync(join(__dirname, 'dados_conteudo_aplicado.json'), 'utf8')) as ConteudoAplicadoLancamentoDados;
  validarDadosConteudoAplicado(dados);
  const usuario = process.env.SGE_USUARIO_UNIDADE;
  const senha = process.env.SGE_SENHA_UNIDADE;
  if (!usuario || !senha) {
    throw new Error('Defina SGE_USUARIO_UNIDADE e SGE_SENHA_UNIDADE no .env para testar a visão de unidade escolar.');
  }
  await loginSge(page, { baseUrl: process.env.BASE_URL || 'https://homologa-sge.pontoid.com.br', usuario, senha });
  await expect(page.locator('header').getByText('Unidade Escolar', { exact: true })).toBeVisible();
  await lancarConteudoAplicado(page, dados);

  await expect(page.locator('#formAddConteudo')).toBeHidden();
});
