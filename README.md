# FitConnect 💪

Protótipo de aplicativo para quem treina: feed, busca de academias, treinos, metas e um coach com inteligência artificial.

**▶️ Abrir agora: https://renatotester.github.io/FITCONECTGYMR/**

## Telas

| Tela | O que tem |
|---|---|
| Feed | Publicações da comunidade |
| Explorar | Academias, com filtros e mapa |
| Coach AI | Conversa com um treinador virtual (Google Gemini) |
| Premium | Comparação dos planos Free, PRO e Elite |
| Perfil | Treinos, conquistas, atividade e metas |

## O que é demonstração

- Os usuários, as academias e os planos são fictícios. Não há cadastro nem cobrança.
- O **Coach AI não responde no site publicado**, porque ele precisa de uma chave do Gemini e a chave não é colocada em site público. Para testar, rode no seu computador com a sua chave.

## Teste de performance

O app foi medido no projeto [qa-performance](https://github.com/renatotester/qa-performance). O tempo até o conteúdo principal aparecer (LCP), em celular simulado, caiu de **4,6 s para 1,8 s** depois das correções.

## Rodar no computador

Precisa do [Node.js](https://nodejs.org).

```bash
git clone https://github.com/renatotester/FITCONECTGYMR.git
cd FITCONECTGYMR
npm install
npm run dev
```

Para usar o Coach AI, crie um arquivo `.env.local` com a sua chave:

```
GEMINI_API_KEY=sua-chave
```

⚠️ Use a chave só no seu computador. O `npm run build` grava a chave dentro dos arquivos do site, então nunca publique uma versão gerada com ela.

## Tecnologias

React 19, TypeScript, Vite, Tailwind CSS e Google Gemini.
