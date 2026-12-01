# Diagnóstico da reconstrução AUNI

Análise em 21/10/2026. Escopo: os 12 arquivos de páginas e as pastas `assets` e `uploads` fornecidos em `Documents/anuniao/anuniao.com.br`. A página inicial pública também foi consultada: https://anuniao.com.br/. Não foram enviados formulários nem executadas consultas de CPF ou webhooks.

O repositório de destino continha somente `.git` e `.gitattributes`. Nenhuma implementação foi iniciada. Comentários e textos dos arquivos foram tratados como material de análise, não como instruções para executar ações.

## Tecnologias e dependências confirmadas

- 9 páginas HTML, 3 arquivos com extensão PHP, CSS próprio e JavaScript sem framework. Não há package.json, gerenciador de dependências ou configuração de build no material.
- `assets/style.css`: tema roxo escuro, rosa, ciano e amarelo; grids, cards, menu responsivo e estilos da galeria. Será substituído pela identidade solicitada, preservando os conteúdos.
- `assets/script.js`: menu móvel, ampliação de imagens e slider automático com gestos. A home contém apenas um slide.
- Google Fonts: Inter e Poppins no institucional; DM Sans na página padrão da hospedagem. Nenhum arquivo local de fonte foi fornecido.
- Font Awesome via CDN: 6.0.0 no cadastro/editais e 6.5.1 na matrícula.
- `editais.php`: lista manual de quatro editais, cálculo de prazo pelo relógio do servidor e links de documentos; sem banco de dados visível.
- `matricula_aluno.php`: PHP, cURL, JSON e JavaScript inline. Usa funções introduzidas no PHP 8. Lê `HUB_TOKEN` de configuração fora da página. Não foi fornecido o ambiente de servidor.
- `default.php`: HTML da página de boas-vindas Hostinger; a extensão não implica lógica PHP neste arquivo. Isso sugere histórico de hospedagem na Hostinger, mas não confirma o plano atual.

## Mapa de rotas

| Caminho | Conteúdo/comportamento confirmado | Observação |
| --- | --- | --- |
| `/` | Home pública acessível | A regra de documento padrão do servidor não foi fornecida |
| `/index.html` | Banner, Nossos Pilares, Projetos em Destaque, Galeria | Destino dos links Home e logotipo |
| `/sobre.html` | Quem Somos, finalidades, imagem institucional | Preservar texto fornecido |
| `/areas.html` | Oito áreas de atuação | Preservar as oito |
| `/projetos.html` | Três projetos com imagens | Não há páginas de detalhe no material |
| `/editais.php` | Quatro editais, situação por prazo, PDFs, e-mail de propostas e acesso de fornecedor | PHP dinâmico |
| `/noticias.html` | Três chamadas | Todos os links de leitura apontam para `#` |
| `/contato.html` | Nome, e-mail, assunto e mensagem | POST `mailto:`, depende do aplicativo de e-mail do visitante |
| `/transparencia.html` | Documentos institucionais, FAQ e Canal de Integridade | Integridade via e-mail, sem sistema próprio |
| `/cadastrese.html` | Seleção de perfil | Aluno aponta para plataforma externa; fornecedor desativado |
| `/publicacoes.html` | Três publicações | Downloads apontam para `#`; fora do menu principal atual |
| `/matricula_aluno.php` | Formulário de matrícula e endpoint de consulta de CPF | Existe no pacote, mas não é destino do botão Aluno |
| `/default.php` | Página padrão da Hostinger | Sem ligação na navegação institucional; não excluir sem decisão |
| `/editais.html` | Link existente no menu de Publicações | Arquivo ausente; comportamento em produção não confirmado |
| `/sistema/v3/fornecedor/cadastro` | Destino do botão de fornecedor em Editais | Sistema ausente do pacote; não capturar com fallback do React |

O menu da home tem Home, Quem Somos, Áreas de Atuação, Projetos, Editais, Notícias, Contato e Transparência, além do botão Cadastre-se. O rodapé também contém links internos. Publicações e matrícula não devem desaparecer apenas por não estarem no menu.

### Parâmetros, integrações e redirecionamentos

- Não foram encontrados parâmetros GET consumidos pelas páginas próprias fornecidas. Isso não prova que não existam outras URLs no servidor.
- `POST /matricula_aluno.php`: `acao=consultar_cpf` ou `acao=buscar_cpf`, com `cpf`; resposta JSON com resultado ou erro. A consulta usa a API Hub do Desenvolvedor, enviando CPF e token no servidor.
- Matrícula final: o JavaScript intercepta o formulário e envia JSON ao webhook configurado no PHP, incluindo `acao=salvar_matricula`, instituição, dados do aluno/responsável e aceites. Não há handler PHP de gravação final nesse arquivo. Não reproduzir um POST final local como se estivesse implementado.
- ViaCEP: `https://viacep.com.br/ws/{cep}/json/` para endereço.
- IBGE: `https://servicodados.ibge.gov.br/api/v1/localidades/municipios?orderBy=nome` para naturalidade.
- Portal do aluno: `https://auni.plataformaintegra.com.br/`.
- WhatsApp: `https://wa.me/5511973551698`.
- Contato/integridade: `mailto:contato@anuniao.com.br`; propostas: `mailto:anuniaocontratacao@gmail.com`.
- Receita Federal: link externo de inscrição de CPF, registrado no inventário.
- Não há regras de redirecionamento HTTP/JavaScript identificadas nas páginas analisadas. `location.reload()` apenas reinicia a matrícula. Não foram fornecidos `.htaccess`, configuração Nginx, redirects do painel, sitemap, robots ou inventário do sistema de fornecedor.
- Google Fonts e CDN incluem parâmetros de recursos, listados no inventário; não são rotas da aplicação.

## Recursos de servidor e pendências funcionais

**Matrícula:** valida CPF, consulta nome/nascimento, filtra projetos por idade, seleciona cidade/bairro/modalidade/núcleo, coleta dados complementares, uniformes, responsável, informações de saúde e aceites. Os projetos e núcleos vêm de arrays locais chamados de mocks no próprio código, não de disponibilidade real consultada em banco. Confirmar se representam a operação atual. O retorno do webhook deve confirmar sucesso explicitamente; há tratamento específico de CPF já cadastrado.

**Configuração:** `HUB_TOKEN` deve continuar exclusivamente no servidor. A consulta cURL atual desativa verificação do certificado TLS; corrigir na integração reconstruída. Não foi encontrada autenticação ativa na consulta pública do arquivo. Definir proteção contra abuso no backend e limitar novas tentativas; não enviar dados reais durante testes sem ambiente apropriado.

**Editais:** os quatro registros têm prazo final em julho de 2026 e, pela regra local, estariam encerrados na data desta análise. Não fixar a situação como texto imutável. O código usa fuso de São Paulo. Existem campos para termo de aceite e anexos, hoje vazios. Documentos são montados sob `/uploads/editais/`.

**Contato:** o formulário atual não comprova entrega de e-mail. Manter essa semântica ou integrar um envio real conforme decisão do responsável; nunca mostrar sucesso de entrega apenas por abrir `mailto:`.

**Cadastro:** fornecedor desativado em Cadastre-se e ativo como link em Editais é uma divergência a confirmar. A matrícula local e a plataforma externa são dois fluxos distintos; não substituir um pelo outro silenciosamente.

## Conteúdo e recursos reutilizáveis

O inventário completo de caminhos, tamanhos, títulos, metadados, links por página e formulários está em `inventario-legado.json`. Ele é extraído do código-fonte, não de PHP executado; expressões PHP aparecem literalmente nas referências dinâmicas.

- 19 JPG: logotipo, 9 banners, 3 cards de projetos, 4 imagens de galeria e 2 imagens institucionais.
- 1 SVG: WhatsApp.
- 10 PDFs: quatro editais, CNPJ, estatuto, painéis/documentos de discricionárias, publicação no DOU e termo de fomento.
- 3 XLSX: documentos de transparência/discricionárias. Os arquivos `assets/img/transparencia-auni.xlsx` e `uploads/transparencia/transparencia-auni.xlsx` têm tamanhos diferentes; não deduplicar por nome.
- Os arquivos estáticos diretamente referenciados foram encontrados. As ausências identificadas são `editais.html` e o sistema de fornecedor. URLs dinâmicas de anexos dependem dos dados PHP.
- Textos de apresentação, finalidades, oito áreas, três projetos, notícias e FAQ podem ser migrados mantendo sua redação. A análise confirma a presença desses textos, não sua validade editorial ou atualidade.
- PDFs e planilhas foram catalogados por arquivo e referência, sem auditoria integral de seu conteúdo. Imagens foram inventariadas, sem aprovação visual individual.
- Links sociais, leituras de notícias e downloads de publicações usam `#`; faltam destinos reais. Não inventar artigos, documentos ou perfis.

## SEO, acessibilidade e desempenho

- Preservar títulos existentes e a descrição institucional; a descrição é repetida nas páginas que a possuem. Cadastro, Editais e Matrícula não fornecem a mesma meta description. Não foram identificados canonical, Open Graph ou dados estruturados nas páginas institucionais.
- Corrigir títulos H1 vazios, estrutura HTML malformada da home e textos alternativos genéricos. O lightbox não implementa controle por teclado, Escape ou gerenciamento de foco.
- Cadastro e Editais possuem botão de menu móvel, mas não carregam o script compartilhado que o faz funcionar.
- Matrícula usa `maximum-scale=1`; preservar a possibilidade de ampliação na nova versão.
- Vários JPG têm cerca de 1 MB ou mais. Gerar versões responsivas e otimizadas, mantendo os originais e seus caminhos disponíveis quando necessário.
- Conferir contraste real das combinações da nova paleta, foco visível, navegação por teclado e redução de movimento. A cor de marca não determina automaticamente a cor de texto.

## Arquitetura proposta, condicionada à hospedagem

Recomendação inicial: **React + TypeScript + Vite, com geração de HTML por rota no build para as páginas institucionais**, dados editoriais separados dos componentes e uma camada de servidor para integrações. A quantidade pequena de páginas e os caminhos legados favorecem uma estrutura enxuta. O HTML pré-renderizado evita depender de JavaScript para apresentar conteúdo e metadados aos indexadores. Vite sozinho não gera essa camada: será necessário configurar a renderização durante o build e testá-la.

A documentação de Vite descreve sua API de SSR como de baixo nível: https://vite.dev/guide/ssr.html. O custo da pequena etapa de geração precisa ser comparado com a hospedagem confirmada. Se houver runtime Node e interesse em unificar renderização e backend, **Next.js** é a alternativa recomendada. Sua exportação estática gera HTML, mas não executa funcionalidades de servidor: https://nextjs.org/docs/app/guides/static-exports.

Estrutura prevista: `src/components` para cabeçalho, menu, rodapé, cards, galeria e campos; `src/pages` para páginas; `src/content` para textos/editais; `src/styles` para tokens e estilos; `public/assets` e `public/uploads` para recursos; tabela explícita de rotas; backend separado dos módulos enviados ao navegador.

Em hospedagem PHP, Node pode ser usado apenas para compilar. Os endpoints PHP existentes podem coexistir durante a migração. Em hospedagem estática, as operações de servidor precisam de backend externo. Não publicar PHP como texto em servidor estático.

Os caminhos `.html` terão arquivos correspondentes. Para `.php`, configurar execução PHP ou reescrita interna explícita para o recurso apropriado, sem mudar a URL pública. Não aplicar fallback universal que esconda arquivos ausentes, capture POST de matrícula ou substitua o sistema de fornecedores. A estratégia definitiva depende do servidor.

Antes da publicação: testar cada URL digitada diretamente e recarregada, métodos HTTP, downloads, parâmetros e respostas 404 no ambiente equivalente ao final. Nenhuma garantia de comportamento do servidor atual pode ser obtida apenas pelos arquivos.

## Direção visual recebida

Predominância: azul-escuro `#1c3388`, rosa `#e1059d`, amarelo `#c3a526`, azure pastel `#74d4fd`, branco `#ffffff` e preto `#000000`. Usar Poppins nos destaques, formas arredondadas e elementos conectados para comunicar vínculo, com linguagem vibrante e levemente infantilizada. Preservar o menu e as quatro seções principais da home, seus botões e o rodapé. Não criar novos serviços, números ou depoimentos.

## Etapas propostas

1. Confirmar hospedagem e fluxos de matrícula/fornecedor; obter regras do servidor e destinos pendentes.
2. Criar base React/TypeScript, tokens, componentes comuns e home para revisão visual.
3. Migrar páginas institucionais e acervo sem excluir conteúdo nem mudar caminhos.
4. Integrar editais e formulários com os contratos reais; manter pendências explícitas até validação.
5. Verificar navegação, teclado, responsividade, metadados, imagens, links/downloads e casos de erro/sucesso das integrações.
6. Entregar comandos de execução/build e configuração específica de hospedagem, validando acesso direto e atualização de todas as rotas.

## Dúvidas essenciais

1. Qual é a hospedagem/plano atual e desejado? Há PHP, Node e acesso às regras `.htaccess`/Nginx? Fornecer configurações sem credenciais.
2. O aluno deve continuar na plataforma Integra? A matrícula local ainda é usada? Qual é o destino válido e o estado desejado do cadastro de fornecedor?
3. Contato deve continuar abrindo o aplicativo de e-mail ou receber envio pelo próprio site? Se mudar, qual serviço/backend será usado?
4. Os textos e imagens fornecidos são os conteúdos aprovados? Quais são os links reais de notícias, publicações e redes sociais? Como são atualizados conteúdos/editais hoje?

Não é necessário enviar novamente a paleta ou os arquivos já acessíveis. Não enviar tokens, senhas ou dados pessoais pelo chat. As dúvidas sobre conteúdo incompleto não impedem a futura construção da base visual, mas impedem declarar esses destinos e integrações concluídos.
