This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

Instale as dependências do frontend e do backend usando seus respectivos
lockfiles:

```bash
npm ci
npm ci --prefix back
```

Depois, execute o servidor de desenvolvimento do frontend:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

O cache persistente do Turbopack está desativado em desenvolvimento para evitar
erros de manifesto de componentes. Isso pode deixar a inicialização mais lenta.

## Status das lives

O status das lives depende do serviço em `back/server.js`, das credenciais Twitch
(`TWITCH_CLIENT_ID`, `TWITCH_CLIENT_SECRET`) e YouTube (`YOUTUBE_API_KEY`,
`YOUTUBE_CHANNEL_ID`). Em desenvolvimento o frontend consulta `http://localhost:3001`.
Em produção, defina `NEXT_PUBLIC_LIVE_API_URL` no build do frontend com a URL
HTTPS pública do backend e `FRONTEND_ORIGIN` no backend com a origem do site
(por exemplo, `https://seu-dominio.com`). Se uma plataforma não puder ser
consultada, a página informa que o status não pôde ser confirmado.

Na Vercel, publique o diretório `back` como projeto Express separado e configure
nele as credenciais e `FRONTEND_ORIGIN`. O frontend precisa apontar para a URL
HTTPS desse projeto. As consultas externas têm timeout de 5 segundos; resultados
bem-sucedidos são reutilizados por 30 segundos e o token da Twitch é mantido até
próximo do vencimento. O cache fica na memória de cada instância, não é
compartilhado entre instâncias ou regiões e não substitui proteção contra abuso.
Configure no Firewall do projeto backend regras de limite de requisições para
`/api/live-status/twitch` e `/api/live-status/youtube`, com ação de bloqueio ou
429. CORS não impede chamadas diretas à API. Verifique o funcionamento e as
quotas depois da publicação.

## Headers de segurança e imagens

O frontend envia headers de segurança e uma Content Security Policy compatível
com as origens dos embeds e fontes usadas pelo site. A política permite scripts
e estilos inline para manter a renderização atual; portanto, não equivale a uma
CSP estrita com nonces. A origem de `NEXT_PUBLIC_LIVE_API_URL` é incluída no
build da política: após alterar a URL, faça um novo deploy. Teste os players e
o chat ao vivo, e revise a política antes de adicionar novos serviços externos.
HSTS é aplicado apenas em produção; mantenha HTTPS habilitado na hospedagem.
O carrossel usa imagens otimizadas pelo Next.js e carrega apenas o slide ativo.

## Vídeos e matérias

Configure `YOUTUBE_CHANNEL_ID` também no ambiente do servidor Next.js (por
exemplo, em `.env.local`, sem o prefixo `NEXT_PUBLIC_`). A página de conteúdo
consulta o feed público do canal e revalida os vídeos a cada 1 hora. Caso
o ID esteja ausente ou o feed falhe, uma mensagem é exibida em vez de vídeos
fictícios. O modelo de matérias inclui `summary`, `internalSlug` e
`hasInternalDetail`. O link de bastidores só aparece quando os dois últimos
campos estão preenchidos; marque `hasInternalDetail` como `true` apenas quando
a página correspondente em `/conteudo/materias/[slug]` existir. Essa rota e o
Payload CMS ainda não estão implementados.

## Publicações do Instagram

A página de conteúdo e `GET /api/instagram` consultam a Instagram API com
Instagram Login no servidor, usando cache de uma hora. Fotos e Reels aparecem
como cartões com links para a publicação original; o site não reproduz o vídeo
internamente. Se a API falhar ou não estiver configurada, a página informa a
indisponibilidade e oferece um link para o perfil.

Para ativar:

1. Crie um aplicativo Meta do tipo Business e configure
   [Instagram Login](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/get-started)
   para a conta profissional. Autorize a permissão `instagram_business_basic`.
2. No painel da Meta, gere um token para a conta e obtenha o ID da conta
   profissional conforme o guia oficial. Configure `INSTAGRAM_ACCESS_TOKEN` e
   `INSTAGRAM_USER_ID` nas variáveis de ambiente do servidor Next.js na Vercel
   (ou em `.env.local` para desenvolvimento). Nunca publique o token nem use
   `NEXT_PUBLIC_` nessas variáveis.
3. Tokens gerados no painel têm validade de 60 dias, segundo a Meta. Programe a
   renovação antes de expirar e atualize a variável na Vercel; este projeto não
   renova tokens automaticamente. Após configurar ou alterar as variáveis,
   publique novamente e teste com a conta real.
4. Configure também uma regra de limite de requisições para `/api/instagram` no
   Firewall do projeto frontend, especialmente para evitar chamadas repetidas à
   Meta enquanto a integração estiver indisponível.

## Formulário de contato

O formulário oferece envio pelo WhatsApp ou por e-mail. No WhatsApp, o visitante
precisa confirmar o envio no aplicativo. O e-mail é encaminhado pelo Resend; a
confirmação na página significa que o serviço aceitou a mensagem, não que ela
foi entregue à caixa de entrada.

Para habilitar o e-mail na Vercel:

1. Crie uma conta no [Resend](https://resend.com/) e
   [verifique um domínio de envio](https://resend.com/docs/dashboard/domains/introduction).
2. Crie uma chave de API e configure as variáveis de ambiente do projeto na
   Vercel: `RESEND_API_KEY`, `CONTACT_EMAIL_FROM` (remetente no domínio
   verificado) e `CONTACT_EMAIL_TO` (destinatário confirmado:
   `navemae@nohandsneto.tv`). Nunca use o prefixo `NEXT_PUBLIC_` na chave.
3. Antes de habilitar o envio em produção, configure e publique uma regra de
   [limitação de requisições no Vercel Firewall](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting)
   para o caminho `/api/contato`, com ação de bloqueio ou resposta 429. A API é
   pública e, sem essa proteção, pode ser abusada e consumir a cota do Resend.
4. Faça um novo deploy e teste o envio e o recebimento reais. Caso a configuração
   esteja ausente ou o serviço falhe, a página informa o erro e mantém os dados
   preenchidos para nova tentativa ou envio pelo WhatsApp.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
