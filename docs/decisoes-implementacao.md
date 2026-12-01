# Decisões após o diagnóstico

O usuário confirmou desenvolvimento exclusivamente local, React com Tailwind, matrícula apenas como acesso ao sistema externo, cadastro de fornecedor indisponível, contato via aplicativo de e-mail e reutilização temporária de textos/imagens existentes.

A proposta de integração local de matrícula foi descartada por essa orientação. Nenhum PHP legado, token, webhook ou dado de alunos foi copiado para o aplicativo. O acervo público foi preservado com seus caminhos originais; versões otimizadas complementam as imagens.

Identidade aplicada: azul #1c3388 predominante, rosa #e1059d, amarelo #c3a526 e azure #74d4fd nos detalhes, com fundos claros, Poppins, contornos arredondados e grafismos conectados. Menu, pilares, projetos e galeria da home foram mantidos.

A instalação do Tailwind utiliza o plugin oficial para Vite, conforme https://tailwindcss.com/docs/installation/using-vite. Vite 6 é compatível com o Node 22.15 disponível neste ambiente. A versão efetivamente instalada consta do package-lock.json.

A infraestrutura de hospedagem ficará para uma etapa posterior. O build já produz HTML por rota; essa geração não substitui a futura configuração de servidor para URLs com extensão PHP, redirects e status HTTP.
