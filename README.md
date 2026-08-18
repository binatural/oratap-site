# oratap-site

Site institucional do **OraTap**, teclado e atalhos para iPhone.

Serve a página institucional, a política de privacidade, os termos de uso e o
suporte público do app.

## Rotas

| Caminho        | O que faz                                  |
| -------------- | ------------------------------------------ |
| `/`            | Página institucional                       |
| `/privacy`     | Política de privacidade (URL canônica)     |
| `/support`     | Suporte e perguntas frequentes             |
| `/terms`       | Termos de uso                              |
| `/privacidade` | Alias em português para `/privacy`         |
| `/suporte`     | Alias em português para `/support`         |
| `/termos`      | Alias em português para `/terms`           |

## Estrutura

```
index.html     página institucional
privacy.html   política de privacidade
support.html   suporte e perguntas frequentes
terms.html     termos de uso
site.css       estilos compartilhados
vercel.json    rotas e cabeçalhos de segurança
```

Não há dependências nem etapa de build: é HTML e CSS puros.

## Publicar

O deploy é automático: qualquer push na branch `main` publica em produção
pela integração com a Vercel.

A URL canônica da privacidade é `https://oratap.vkim.com.br/privacy`.
Contato: `oratap@vkim.com.br`.
