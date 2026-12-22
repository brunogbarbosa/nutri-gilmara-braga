# Gilmara Braga Bentes — Nutricionista em Manaus

Site institucional de Gilmara Braga Bentes (@gilmarabraga.nutri), nutricionista
em Manaus (AM). Saúde da mulher, nutrição clínica e fito funcional e nutrição
oncológica funcional; nutricionista da FCECON/AM, com atendimento no Instituto
Integralle, no Dom Pedro I.

Base: template Editorial Oliva Premium (Next.js App Router, TypeScript,
fontes locais Cormorant Garamond + Instrument Sans), personalizado com
paleta verde-petróleo/dourado quente/areia/marfim extraída das fotos e
monograma GB.

## Contato confirmado

- **WhatsApp (92) 98610-3924**, confirmado no link da bio do Instagram
  (api.whatsapp.com/send?phone=5592986103924). Todos os CTAs apontam para ele.
- Pendências antes de divulgar: confirmar CRN, endereço completo/horários do
  Instituto Integralle e formatos de atendimento com a profissional. Nenhum
  desses dados foi inventado no site.

## Desenvolvimento

```sh
npm ci
npm run dev
npm run build
npm run typecheck
```

## Deploy (Vercel)

1. Importe este repositório na Vercel (framework Next.js detectado automaticamente).
2. Nenhuma variável de ambiente é obrigatória. Opcional: `NEXT_PUBLIC_SITE_URL`
   com a URL pública final para metadados absolutos.
3. Deploy a partir da branch `main`.
