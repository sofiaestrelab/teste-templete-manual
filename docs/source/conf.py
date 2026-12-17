import os
import sys

# -- Roles para destacar células de tabelas via CSS (_static/custom.css)
from docutils import nodes
from docutils.parsers.rst import roles


def destaque_amarelo_claro_role(name, rawtext, text, lineno, inliner, options={}, content=[]):
    node = nodes.inline(rawtext, text, classes=['destaque-amarelo-claro'])
    return [node], []


def destaque_azul_claro_role(name, rawtext, text, lineno, inliner, options={}, content=[]):
    node = nodes.inline(rawtext, text, classes=['destaque-azul-claro'])
    return [node], []


roles.register_local_role('destaque-amarelo-claro', destaque_amarelo_claro_role)
roles.register_local_role('destaque-azul-claro', destaque_azul_claro_role)

# Adiciona o diretório atual ao path
sys.path.insert(0, os.path.abspath('.'))

# -- Informações do projeto
project = 'Manual de Consulta do PNCP'
copyright = '2026, Ministério da Gestão e Inovação em Serviços Públicos - MGI'
author = 'COPNCP/CGGES/DELOG/SEGES/MGI'

release = '2.0'
version = '2.0'

# -- Extensões
extensions = [
    'sphinx.ext.duration',
    'sphinx.ext.doctest',
    'sphinx.ext.autodoc',
    'sphinx.ext.autosummary',
    'sphinx.ext.intersphinx',
    'sphinx_rtd_theme',
]

language = 'pt_BR'

# -- Caminhos
templates_path = ['_templates']
html_static_path = ['_static']
exclude_patterns = ['_build', 'Thumbs.db', '.DS_Store']
master_doc = 'index'
source_suffix = '.rst'

# -- Saída HTML (visual do template-tutoriais: tema Read the Docs + CSS/JS próprios)
html_theme = 'sphinx_rtd_theme'

# Ordem importa: custom.css libera a largura; extra.css limita a largura do texto
html_css_files = [
    'custom.css',
    'extra.css',
]

# Botões de tamanho de texto/impressão (font-size.js) e popup de imagens (custom.js)
html_js_files = [
    'font-size.js',
    'custom.js',
]

# Logo só é usado se o arquivo existir (evita erro de build na versão de teste)
_logo = 'img/logo-pncp-transparente-branco.png'
if os.path.exists(os.path.join(os.path.dirname(__file__), '_static', _logo)):
    html_logo = '_static/' + _logo

html_theme_options = {
    'logo_only': False,
    'display_version': True,
    # Menu lateral com títulos longos quebrando linha (ver custom.css)
    'collapse_navigation': False,
    'navigation_depth': 3,
}
