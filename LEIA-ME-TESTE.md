# Versão de teste – Manual de Consulta do PNCP (Sphinx)

Mantém o Sphinx + `sphinx_rtd_theme` e traz o visual/recursos do template
[emilix10-bit/template-tutoriais](https://github.com/emilix10-bit/template-tutoriais).

## O que veio do template
- `docs/source/_static/custom.css` e `extra.css`: texto com largura máxima de 820 px, tabelas com quebra de linha, imagens com borda, menu lateral com quebra de linha.
- `docs/source/_static/font-size.js`: botões **A-, A, A+** e **Imprimir**, inseridos automaticamente no topo de cada página.
- `docs/source/_static/custom.js`: clique na imagem abre popup ampliado (fecha com X, clique no fundo ou Esc).
- `.readthedocs.yaml`: além do site normal, gera a **versão completa em página única** em `/singlehtml/` (equivale ao `manual-completo` do template).

## Para completar
1. Copie as pastas `protocolo_de_comunicacao`, `acesso_ao_pncp`, `recomendacoes_iniciais`, `tabelas_de_dominio` e `catalogo_de_servicos` para `docs/source/` e reative-as no `toctree` do `index.rst` (instruções no fim do arquivo). Os avisos `unknown document` somem depois disso.
2. Coloque as imagens em `docs/source/_static/img/` (`capa_manual_consulta_pncp.jpg` e `logo-pncp-transparente-branco.png`). O logo só é usado se o arquivo existir.

## Build local
```
pip install -r docs/requirements.txt
sphinx-build -b html docs/source docs/build/html
```
