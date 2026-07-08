# Data Quality Pipeline Dashboard

Dashboard em React + TypeScript para controle de demandas de clínicas acompanhadas pelo time de Data Quality.

## Funcionalidades do MVP

- Visual moderno com foco em UI/UX.
- Projeto React com Vite e TypeScript.
- Cards de resumo com indicadores principais.
- Gráfico em colunas por etapa do pipeline.
- Tooltip ao passar o mouse nas colunas.
- Clique na coluna para listar as clínicas daquela etapa.
- Filtros por clínica/cidade, prioridade e vendedor.
- Tabela detalhada das demandas.
- Estrutura preparada para futura conexão com Supabase.
- Alternância entre tema claro e escuro com preferência salva no navegador.

## Etapas do pipeline

- Waiting information
- Profiles validation
- Preboarding Revision
- On hold
- Contract validation
- Follow up activation
- Closed Won
- Closed Lost

## Como rodar localmente

```bash
npm install
npm run dev
```

Depois acesse a URL exibida no terminal, normalmente:

```bash
http://localhost:5173/
```

## Como gerar build

```bash
npm run build
```

## Configuração futura do Supabase

Crie um arquivo `.env` com base no `.env.example`:

```bash
VITE_SUPABASE_URL=sua_url_do_supabase
VITE_SUPABASE_ANON_KEY=sua_chave_anonima
```

O arquivo `supabase-schema.sql` contém uma sugestão de tabela para criar no Supabase.

## Deploy na Vercel

Na Vercel, importe o repositório do GitHub e use as configurações padrão para Vite:

- Framework Preset: Vite
- Build Command: npm run build
- Output Directory: dist
- Install Command: npm install


## Observação sobre instalação

Esta versão não inclui `package-lock.json` para evitar apontamentos para registries internos. Se ocorrer erro de rede, confirme o registry com `npm config get registry`.


## Observação importante

Não execute `npm audit fix --force`, pois ele pode atualizar o Vite para uma versão incompatível com o plugin React e quebrar o deploy na Vercel.

Versões fixadas para deploy estável:

- Vite: 5.4.21
- @vitejs/plugin-react: 4.7.0
- TypeScript: 5.6.2
