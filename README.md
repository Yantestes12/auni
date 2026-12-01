# AUNI — site institucional

React 19, TypeScript, Vite e Tailwind CSS 4. Desenvolvimento local, sem dependência de PHP, banco de dados ou credenciais. Poppins é servida localmente. As páginas institucionais também são pré-renderizadas no build.

## Executar

Requer Node.js 22 e npm.

```sh
npm install
npm run dev
```

Abra http://127.0.0.1:5173. No PowerShell, se a política de execução bloquear `npm`, use `npm.cmd`.

## Validar e gerar build

```sh
npm run check
npm run build
npm run preview
npm run test:e2e
```

O build está em `dist/`; a prévia local em http://127.0.0.1:4173. Os testes utilizam Microsoft Edge instalado no computador e iniciam a prévia automaticamente. Execute o build antes dos testes. Não enviam formulários nem consultam dados pessoais; o redirecionamento externo é interceptado.

## Organização

- `src/content.ts`: menu, rotas, textos, projetos, notícias, editais e documentos.
- `src/pages.tsx`: páginas e seus comportamentos.
- `src/components.tsx`: cabeçalho, rodapé, botões, imagens, galeria e componentes compartilhados.
- `src/styles.css`: integração Tailwind, paleta, estilos e responsividade.
- `src/App.tsx`: correspondência explícita dos caminhos legados.
- `public/assets/img` e `public/uploads`: acervo original preservado.
- `public/assets/optimized`: versões WebP responsivas. Para regenerar após trocar imagens: `node scripts/optimize-images.mjs`.
- `scripts/prerender.mjs`: HTML por rota para apresentar conteúdo e metadados sem aguardar JavaScript.

## Decisões confirmadas

- Aluno acessa `https://auni.plataformaintegra.com.br/`. `/matricula_aluno.php` encaminha para essa plataforma, sem formulário local ou integração com CPF.
- Cadastro de fornecedor indisponível. O antigo caminho `/sistema/v3/fornecedor/cadastro` informa essa condição.
- Contato monta um endereço `mailto:` com assunto e mensagem; o usuário conclui o envio no aplicativo de e-mail. Não há confirmação de entrega no site.
- Conteúdo e imagens atuais podem ser substituídos. Notícias e publicações sem destinos reais exibem a pendência; não simulam leitura/download. Perfis sociais não foram inventados.
- Rotas `.html` e `.php` são mantidas. `/editais.html`, referenciada no legado, também abre Editais. `/default.php` tem uma página de orientação ao site institucional.
- Editais usam os prazos originais com offset de Brasília. O estado é atualizado pelo relógio do navegador; os prazos estão presentes no HTML pré-renderizado.

## Limites desta entrega

Hospedagem e deploy não fazem parte desta etapa. O servidor local trata `.php` como páginas React/HTML; não executa PHP. Na hospedagem futura será necessário configurar MIME/reescritas para esses caminhos, o redirecionamento externo e respostas HTTP 404. Não publicar os arquivos `.php` gerados sem definir o comportamento do servidor. A tela 404 local não configura por si só o status HTTP de produção.

Ainda faltam destinos de notícias, PDFs de publicações e perfis sociais do conteúdo legado. As imagens têm alternativas básicas; descrições editoriais específicas poderão ser refinadas na troca do acervo. O envio efetivo de e-mail depende do aplicativo do visitante.

O diagnóstico em `docs/diagnostico-legado.md` registra a análise histórica anterior às decisões acima; as pendências de backend de matrícula ali descritas não integram o escopo atual.
