# Easy Automação e Consultoria

Site institucional one-page da Easy Automação e Consultoria, desenvolvido em Next.js com Tailwind CSS.

O foco comercial do site é gerar contato para diagnóstico operacional, comunicando a dor central de empresas que crescem sem controle e perdem dinheiro com falhas, retrabalho e decisões sem dados confiáveis.

## Tecnologias

- Next.js
- React
- TypeScript
- Tailwind CSS
- Sem backend
- Sem banco de dados
- Sem variáveis de ambiente obrigatórias

## Como rodar localmente

1. Instale o Node.js.

Use uma versão recente do Node.js, preferencialmente Node 20 ou superior.

2. Instale as dependências do projeto:

```bash
npm install
```

3. Rode o ambiente local:

```bash
npm run dev
```

4. Abra o site no navegador:

```bash
http://localhost:3000
```

## Comandos úteis

Rodar em desenvolvimento:

```bash
npm run dev
```

Gerar build de produção:

```bash
npm run build
```

Rodar a versão de produção depois do build:

```bash
npm run start
```

## Publicação na Vercel

1. Envie este projeto para um repositório Git, como GitHub, GitLab ou Bitbucket.
2. Acesse a Vercel e clique em `Add New Project`.
3. Importe o repositório do site.
4. Confirme as configurações:

```bash
Framework Preset: Next.js
Install Command: npm install
Build Command: npm run build
Output Directory: .next
```

5. Não é necessário cadastrar variáveis de ambiente.
6. Clique em `Deploy`.
7. Depois da publicação, teste os botões de WhatsApp, links do menu e visualização mobile.

## Checklist de arquivos

- `package.json`: scripts e dependências do projeto.
- `.gitignore`: arquivos e pastas que não devem ser enviados para o repositório.
- `next.config.mjs`: configuração do Next.js.
- `tailwind.config.ts`: cores, fontes e tema visual.
- `postcss.config.mjs`: configuração do Tailwind/PostCSS.
- `tsconfig.json`: configuração do TypeScript e alias `@/`.
- `app/layout.tsx`: SEO, título, meta description e estrutura HTML.
- `app/page.tsx`: ordem das seções da landing page.
- `app/globals.css`: estilos globais e utilitários.
- `components/`: componentes visuais do site.
- `data/site.ts`: dados editáveis da empresa, textos, WhatsApp e listas comerciais.
- `public/easy-logo-blue.png`: logo azul para áreas claras.
- `public/easy-logo-white.png`: logo branco para áreas escuras.

## Onde alterar telefone, e-mail, Instagram e WhatsApp

As informações principais ficam centralizadas em:

```bash
data/site.ts
```

Altere este bloco:

```ts
export const company = {
  name: "Easy Automação e Consultoria",
  shortName: "Easy Automação",
  cnpj: "18.065.836/0001-30",
  phoneDisplay: "91 8828-0313",
  whatsappNumber: "559188280313",
  email: "max@easyautomacao.com",
  instagram: "@easyautomacao_",
  instagramUrl: "https://www.instagram.com/easyautomacao_/",
  diagnosisMessage: "Olá, quero solicitar um diagnóstico da operação da minha empresa.",
  whatsappMessage: "Olá, quero falar com a Easy sobre automação e controle da minha empresa."
};
```

Observações importantes:

- `phoneDisplay` é o telefone como aparece no site.
- `whatsappNumber` deve ficar apenas com números, usando código do país e DDD.
- `diagnosisMessage` é a mensagem do CTA principal.
- `whatsappMessage` é a mensagem do CTA secundário.
- `instagramUrl` deve conter o link completo do perfil.

## Onde alterar textos comerciais

Também em `data/site.ts`:

- `pains`: cards da seção de dores.
- `solutions`: blocos de solução.
- `heroSignals`: sinais rápidos exibidos na primeira dobra.
- `diagnosisSteps`: passos do diagnóstico no hero.
- `beforeItems`: lista do cenário antes.
- `afterItems`: lista do cenário depois.

## Onde alterar cores

As cores principais ficam em:

```bash
tailwind.config.ts
```

Procure por:

```ts
colors: {
  easy: {
    navy: "#07152f",
    blue: "#0629d9",
    deep: "#041027",
    steel: "#a9b2c1",
    silver: "#e5e7eb",
    ink: "#0f172a"
  }
}
```

## SEO

O título e a meta description ficam em:

```bash
app/layout.tsx
```

Valores atuais:

- Title: `Easy Automação e Consultoria | Controle, Gestão e Automação Empresarial`
- Meta description: `Empresas sem controle perdem dinheiro todos os dias. A Easy ajuda sua empresa a organizar processos, automatizar rotinas e tomar decisões com dados confiáveis.`

## Checklist antes de publicar

- Rodar `npm install`.
- Rodar `npm run build`.
- Abrir `npm run dev` e testar em desktop.
- Testar em celular ou modo responsivo do navegador.
- Clicar no CTA `Solicitar diagnóstico da operação`.
- Conferir se o WhatsApp abre com a mensagem correta.
- Conferir telefone, e-mail, CNPJ e Instagram no rodapé.
- Conferir se os logos carregam nas áreas clara e escura.
- Revisar título e meta description.
- Publicar na Vercel.

## Observação sobre build

O projeto foi estruturado para compilar com:

```bash
npm run build
```

Caso o ambiente bloqueie acesso ao registro do npm durante `npm install`, libere acesso a `https://registry.npmjs.org/` e execute novamente.
