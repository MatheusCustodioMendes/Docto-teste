# Data Quality Pipeline Dashboard

Dashboard para controle das demandas de clínicas do time de Data Quality, com foco em visualização por etapa, filtros, links externos e acompanhamento de SLA.

## Recursos atuais

- React + TypeScript + Vite
- Layout responsivo e moderno
- Tema claro/escuro com botão no canto superior direito
- Tema salvo no navegador com `localStorage`
- Cards de resumo operacional
- Gráfico em colunas por etapa
- Clique na coluna do gráfico abre um modal com as clínicas daquela etapa
- Clique em uma clínica abre um modal de detalhamento completo
- Filtros por clínica/cidade/vendedor, prioridade e vendedor
- Novas colunas de links externos:
  - CASE DQ
  - Marketplace
  - Hays
  - Link planilha perfis
- Adição/edição de links externos via modal
- Links salvos no navegador com `localStorage`
- Coluna única de SLA / Tempo parado
- Tooltip com histórico completo de tempo em cada etapa
- SLA parado automaticamente em `Closed Won` e `Closed Lost`
- Arquivo `supabase-schema.sql` preparado para a próxima fase

## Como rodar localmente

```bash
npm install
npm run dev
```

Abra o link mostrado no terminal, normalmente:

```text
http://localhost:5173/
```

## Testar build antes de subir

```bash
npm run build
```

## Subir atualização para o GitHub

Depois que o repositório já estiver configurado:

```cmd
cd C:\_Projetos\doc-teste-dashboard && npm run build && git add . && git commit -m "Atualizacao do dashboard" && git push
```

## Observação sobre dependências

Não rode:

```bash
npm audit fix --force
```

Esse comando pode atualizar o Vite para uma versão incompatível com o plugin React usado no projeto. Para esse MVP, mantenha as versões do `package.json`.
