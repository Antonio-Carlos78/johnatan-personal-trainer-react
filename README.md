# Johnatan Bernardo — Personal Trainer Online

Execute `npm ci` e `npm run dev` para editar a página localmente.

## Preencher os dados

Edite **`src/data/content.js`**. Os campos opcionais começam vazios.

| Campo | O que colocar |
| --- | --- |
| `whatsapp` | Número com código do país e DDD, somente dígitos. Ativa o link com mensagem personalizada e o botão flutuante. |
| `instagram` | URL completa do perfil oficial. |
| `site` | URL pública na raiz do domínio, com `https://`. Ativa canonical, imagem de compartilhamento e sitemap no build. |
| `heroPhoto` | Caminho da foto de capa. Sem foto, usa a imagem de academia local `public/gym.webp` (Unsplash, foto `1534438327276-14e5300c3a48`). |
| `portrait` | Caminho do retrato do profissional. Sem foto, usa a marca JB no desktop. |
| `credentials`, `cref` | Formação e registro profissional. |
| `testimonials` | Depoimentos reais autorizados. Copie o modelo comentado, sem `//`, uma vez por aluno. A foto é opcional. |
| `plans`, `benefits`, `assessment` | Planos, benefícios comuns e avaliação avulsa. Informe o preço total em reais e a duração em meses. A média mensal é calculada automaticamente. A seleção dispara `select_plan`. |

Coloque as imagens em `public/`, de preferência em WebP. Por exemplo, para `public/johnatan.webp` use `"/johnatan.webp"`. Para a capa, prefira o assunto na parte direita da foto.

Sem número válido, o visitante pode copiar a mensagem. Nenhum contato é enviado nem armazenado. Para testar a cópia use localhost ou HTTPS.

## Publicar e medir

O guia da primeira tela (`guide_open`) usa as opções de `goals` e o campo `intent` de cada plano. A confirmação atualiza o objetivo, o plano e a mensagem de contato. O comparador (`compare_prices`) alterna entre total e média mensal, sem simular parcelamento.

Rode `npm run build` após cada alteração. Use `npm run preview` para conferir o HTML pré-renderizado e publique a pasta `dist/` na raiz do domínio.

O site registra eventos em `window.dataLayer`: `start_plan`, `view_plans`, `view_testimonials`, `select_goal`, `faq_open`, `copy_message` e `whatsapp_click`. Para enviá-los ao Analytics, conecte o contêiner do Google Tag Manager e configure os acionadores de evento personalizado. Por padrão, nenhum dado é enviado a serviços de métricas. Cliques não confirmam conversas ou matrículas.
