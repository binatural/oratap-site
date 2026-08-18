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
| `/admin`       | Códigos Pro (protegido por senha)          |

## Estrutura

```
index.html     página institucional
privacy.html   política de privacidade
support.html   suporte e perguntas frequentes
terms.html     termos de uso
admin.html     geração de redeem codes (TestFlight)
api/           redeem e admin
site.css       estilos compartilhados
vercel.json    rotas e cabeçalhos de segurança
```

A página `/admin` fica fora da navegação pública. Os códigos Pro ficam num Blob privado da Vercel.

## Publicar

O deploy é automático: qualquer push na branch `main` publica em produção
pela integração com a Vercel.

A URL canônica da privacidade é `https://oratap.vkim.com.br/privacy`.
Contato: `oratap@vkim.com.br`.
