# testes_NIC — Essência Serena Ateliê (catálogo + WhatsApp)

Landing page da **Essência Serena Ateliê** (sabonetes artesanais, público feminino): catálogo completo, escolha de essência, sabonete personalizado e pedido enviado pelo **WhatsApp** (+55 45 98813-5368, Instagram @essenciaserena_atelier).
Fonte do conteúdo: apresentação "Formatos sabonetes artesanais" (WPS, 4 slides): 18 produtos (+1 vindo do Instagram), 25 essências, bases/cores/ervas para personalizar.

## Rodar
Abrir `index.html` com duplo clique funciona (carrega `app.js`, um bundle clássico). **Depois de editar qualquer arquivo em `src/`, rode `node scripts/build.mjs`** (ou `npm run build`) para regenerar `app.js`. `npm run dev` sobe um servidor estático opcional em http://localhost:5173.

## Stack
HTML, CSS e JS puros (ES modules em src/, juntados em app.js). Fontes: Cormorant Garamond (títulos) + Hanken Grotesk (texto) + Great Vibes (só no logo), via Google Fonts.

## Visual
Tema escuro feminino, pedido pelo usuário: fundo berinjela, campos vinho / musgo / ameixa, destaque lavanda (🪻 da bio da marca). Logo recriado em texto (`shared/components/logo.js`) a partir da foto de perfil do Instagram @essenciaserena_atelier. Animações: título que sobe da máscara, mosaico em obturador, parallax, faixa de essências, entradas ao rolar, toast ao adicionar, botão flutuante do WhatsApp com pulso e lembrete.

## Arquitetura: Vertical Slice
Cada funcionalidade vive inteira em `src/features/<slice>/` (`index.js` = API pública + `<slice>.css`). Slices **não importam uns dos outros**: falam por eventos em `src/shared/lib/bus.js`. `src/main.js` só compõe.

```
index.html
app.js                gerado por scripts/build.mjs (não editar)
src/main.js
src/features/
  hero/               topo: título, mosaico de fotos, navegação
  catalog/            products.js (dados) + grade de tiles + stepper de quantidade
  cart/               estado do pedido (localStorage), gaveta <dialog>, botão flutuante
  whatsapp-checkout/  monta a mensagem e o link wa.me (encaixa no slot do cart)
  essences/           vitrine das 25 essências
  customize/          montador de sabonete personalizado (base, cor, ervas)
  spa/                Spa dos pés relaxante (novidade do Instagram)
  atelier/            Feito à mão + kits para presente (fotos do Instagram)
  how-to-order/       3 passos
  contact/            contato, rodapé (ícones Instagram e WhatsApp) e botão flutuante do WhatsApp
src/shared/
  config.js           nome, WhatsApp, Instagram
  lib/                bus (eventos), format (R$), reveal (entrada ao rolar), parallax
  components/         logo, ícones (WhatsApp, Instagram)
  data/essences.js    lista usada por essences e cart
  styles/base.css     tokens (paleta lilás/sálvia/rosé), tipografia, botões
public/images/        produtos/ (18), bases/ (3), instagram/ (5 posts da marca, 640 px)
scripts/build.mjs     junta src/ em app.js
scripts/serve.mjs     servidor estático opcional
```

Eventos: `cart:add`, `cart:decrement`, `cart:add-custom`, `cart:open` (entrada) e `cart:changed` (saída, com items/total).

## Pendências para a cliente
- Sabonete de açafrão, mel e cidreira (novidade do Instagram, reel de 21/11/2026): preço R$8,99 e 100 g são PROVISÓRIOS e ainda sem foto ("Foto em breve", flag `semFoto` em `catalog/products.js`). Pedir preço, peso e foto.
- Instagram público mostra só 12 posts; o destaque "Sabonetes" e o resto do feed exigem login. Os demais produtos dos posts já estão no catálogo. Possível: o "Espuma do Mar" (massageador, essência Wersal Árabe, post de 22/10/2026) é o nosso Sabonete massageador — CONFIRMAR antes de renomear.
- Preço do "Sabonete de mel": catálogo diz R$109,00 (parece erro); usado R$10,99 em `catalog/products.js` — CONFIRMAR.
- Agrupamento das essências (Frutadas/Florais/Suaves e amadeiradas) é organização nossa.
- Nomes das 9 cores (Rosa, Roxo, Vermelho…) são nossos; valor do personalizado é "a combinar".
- Fotos têm 360×480 e as do Instagram 640 px: pedir originais e o arquivo do logo para melhor nitidez.
- Textos curtos do Spa dos pés (descrição de cada etapa) e dos kits foram escritos por nós.
- Entrega: a bio diz "encomendas para Foz do Iguaçu por enquanto"; atualizar quando mudar.

## Qualidade
Direção de arte: skill design-taste-frontend (direção "specimen catalogue"); `.taste-skill/` guarda a direção e os relatórios do inspetor (ignorado no git).
