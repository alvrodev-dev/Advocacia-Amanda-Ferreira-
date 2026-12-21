# Amanda S. Ferreira Advocacia

Prévia comercial independente e não oficial, criada por Álvaro José. O projeto não registra contratação nem realiza atendimento.

## Início

Em uma instalação nova, rode `npm.cmd ci`. Com as dependências instaladas, use `npm.cmd run dev` nesta pasta e abra http://127.0.0.1:5176/ ou http://127.0.0.1:5176/identidade.html. O servidor usa loopback e porta fixa. Para encerrar, Ctrl+C.

- Em outro terminal, execute `npm.cmd test` com o servidor ativo. Playwright usa o Microsoft Edge e atualiza as capturas em screenshots. São oito capturas principais e duas móveis para mockups.
- Confira as imagens antes de executar `npm.cmd run slides`. O PptxGenJS gera duas versões em apresentacao. O material de primeiro contato omite a página de investimento.
- Exporte pelo PowerPoint ou execute scripts/export.ps1 em um Windows com PowerPoint instalado e permissão para executar scripts. O arquivo automatiza a exportação e gera as renderizações em documentacao.
- Use `node scripts/proof.cjs` para agrupar miniaturas. Para slides passe a pasta de renderizações e o nome da folha de revisão como argumentos.
- scripts/assets.mjs gera logotipos, fotos otimizadas, fontes e ícones. Preserve edições manuais antes de executar. As fotos originais selecionadas ficam em scripts/originais.

## Edição

O arquivo config.js reúne dados, textos principais, assuntos, etapas, artigos, perguntas, perfil, telefoneAutor e emailAutor. Conteúdo apenas de fontes confiáveis. Rótulos e metadados ficam no HTML. Cada artigo usa sua posição na lista e uma fotografia identificada pelo índice mais dois. Para novas publicações estáticas, inclua também a página em artigos e a fotografia. As condições comerciais ficam em scripts/slides.mjs. A apresentação usa Georgia e Arial para compatibilidade no PowerPoint. Títulos e textos são editáveis. Fotos, marcas e capturas são imagens.

O site é estático. Use um servidor HTTP para carregar os módulos. Os arquivos do site são index.html, privacidade.html, identidade.html, config.js, artigos, assets e branding. Os materiais comerciais e a documentação ficam separados. Não publique a demonstração.

## Aprovação e privacidade

Mantenha DEMO_MODE ativo. O formulário é uma simulação local e descarta a entrada. O botão WhatsApp abre um aviso. Localização abre o Google Maps somente após clique. A incorporação do mapa é reservada para uma futura versão aprovada. Noindex permanece no HTML.

Todos os dados comerciais e profissionais, inclusive localização, telefone, Direito de Família, temas, fluxo e artigos, precisam de revisão da profissional. Confirmar e-mail, horários, modalidades, registro, formação, experiência, especializações e fotografia autorizada antes de exibi-los. A frase panorâmica é texto editorial da proposta. As imagens são ilustrativas. A revisão da demonstração não equivale a parecer jurídico.

## Referências

Consulta em 20/12/2026. [Publicidade da advocacia, OAB](https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021), [LGPD](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm) e [licença comercial do Pexels](https://help.pexels.com/hc/en-us/articles/360042295214-Can-I-use-the-photos-and-videos-for-a-commercial-project).

Imagens locais em ordem [0.webp](https://images.pexels.com/photos/6585752/pexels-photo-6585752.jpeg), [1.webp](https://images.pexels.com/photos/6585770/pexels-photo-6585770.jpeg), [2.webp](https://images.pexels.com/photos/4050291/pexels-photo-4050291.jpeg), [3.webp](https://images.pexels.com/photos/7534804/pexels-photo-7534804.jpeg), [4.webp](https://images.pexels.com/photos/4467735/pexels-photo-4467735.jpeg). Licenças das fontes e Lucide em documentacao.
