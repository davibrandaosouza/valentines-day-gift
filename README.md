# 💌 Para minha Player 2 (Valentine's Day Project)

Um presente interativo e carinhoso em formato de site, criado para reviver as memórias de uma jornada especial. Construído com muito amor e atenção aos detalhes.

## 💝 Sobre o Projeto

Este projeto é uma declaração de amor interativa. Ele apresenta uma linha do tempo vertical (estilo scrapbook) onde as memórias descem acompanhadas de um "fio vermelho do destino" que conecta todos os momentos. O site proporciona uma experiência suave e fluida de rolagem, terminando com uma carta virtual selada em um envelope que pode ser aberta.

Feito de um **Player 1** para sua **Player 2**.

## ✨ Funcionalidades e Design

- **Linha do Tempo de Memórias (Timeline):** Fotos distribuídas em formato Polaroid, que rotacionam e deslizam suavemente à medida que o usuário rola a página.
- **Fio Condutor Dinâmico:** Uma linha gerada via SVG que percorre toda a página, calculando dinamicamente a posição de cada polaroid e passando lindamente por trás delas.
- **Partículas Virtuais:** Corações e estrelas de vidro que flutuam suavemente pelo fundo para criar uma atmosfera mágica.
- **Envelope e Carta Interativos:** Uma experiência especial de fim de página! Ao chegar no final, encontra-se um envelope 3D interativo. Ao clicar nele, uma cartinha se abre num modal na tela.
- **Rolagem Suave (Smooth Scrolling):** Integração com **Lenis** para garantir um scroll com inércia super satisfatório e fluido.
- **Design Glassmorphism e Cores Premium:** Uma paleta aconchegante (tons de café, terracota, papel envelhecido e verde sálvia) complementada com textos elegantes e tipografias modernas.

## 🛠️ Tecnologias Utilizadas

- **[React](https://reactjs.org/) + [Vite](https://vitejs.dev/):** Estrutura modular e compilação ultrarrápida.
- **[TypeScript](https://www.typescriptlang.org/):** Tipagem estática para um código mais robusto.
- **[Tailwind CSS](https://tailwindcss.com/):** Estilização, degradês, flexbox/grid e responsividade.
- **[Framer Motion](https://www.framer.com/motion/):** Animações complexas, como o Fio Condutor reagindo ao scroll, o envelope em 3D, fades e transições de elementos.
- **[Lenis](https://lenis.studiofreight.com/):** Biblioteca de smooth scroll que transforma a rolagem padrão numa experiência cinemática.

## 🚀 Como Executar Localmente

Siga as instruções abaixo para rodar o projeto na sua própria máquina:

1. **Clone o repositório:**
   ```bash
   git clone <URL_DO_REPOSITORIO>
   ```

2. **Entre na pasta do projeto:**
   ```bash
   cd valentines-day-kay
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

5. **Abra o navegador:**  
   O Vite vai gerar um link (normalmente `http://localhost:5173`). Basta abrir e aproveitar!

## 📸 Como Personalizar

Se você quer adaptar esse código para uma nova história, todas as memórias estão concentradas no arquivo `src/data/story.ts`.  
Lá você pode:
- Alterar as fotos apontando para imagens contidas na pasta `/public`.
- Modificar textos, títulos e cores de fundo (`bgClass`) das polaroids.
- Usar a propriedade `imagePosition` para centralizar perfeitamente rostos cortados usando porcentagens (ex: `"50% 20%"` equivale ao CSS object-position).
- Alterar o texto da carta da tela final editando o arquivo `src/components/LetterModal.tsx`.

---
*♡ FEITO COM AMOR &middot; PARA MINHA PLAYER 2 ♡*
