# Batch Processing

## Propósito

Aplicação de linha de comando (CLI) para processamento em lote de arquivos JSONL contendo dados de clubes de futebol e seus jogadores. O projeto lê um arquivo `.jsonl` linha a linha de forma streaming, valida os registros (filtrando apenas clubes cujo campeonato seja Série A ou Série B), e gera dois arquivos CSV de saída: `clubs.csv` e `players.csv`.

## Tecnologias Centrais

- **Linguagem:** TypeScript (target ES2022, módulos NodeNext)
- **Runtime:** Node.js
- **Frameworks/Bibliotecas:**
  - `pino` + `pino-pretty` — logging estruturado e formatado
  - `date-fns` — manipulação/formatação de datas
  - `tsx` — execução de TS em modo de desenvolvimento
  - `vitest` — testes unitários
  - `eslint` + `prettier` — padronização de código
  - APIs nativas do Node (`fs`, `readline`, `path`) para streaming de arquivos

## Como Executar

### Pré-requisitos

- Node.js instalado
- npm

### Passo a passo

```bash
# 1. Clonar o repositório
git clone <url-do-repositorio>
cd batch-processing

# 2. Instalar dependências
npm install

# 3. (Opcional) Build do projeto
npm run build

# 4. Rodar a aplicação passando um arquivo JSONL de entrada
npm start ./caminho/para/arquivo.jsonl

# Ou especificar a pasta de saída (opcional, padrão: sample_output)
npm start ./caminho/para/arquivo.jsonl ./pasta_de_saida
```

### Modo desenvolvimento

```bash
npm run dev -- ./caminho/para/arquivo.jsonl
```

## Scripts do package.json

| Script          | Descrição                                                                 |
| --------------- | ------------------------------------------------------------------------- |
| `dev`           | Executa o projeto em modo watch com `tsx`, recarregando em alterações.    |
| `build`         | Compila o TypeScript (`tsc`) gerando a pasta `dist/`.                     |
| `start`         | Executa o build compilado em `dist/index.js` via Node.                    |
| `typecheck`     | Verifica tipos sem emitir arquivos, usando `tsconfig.test.json`.         |
| `lint`          | Roda o ESLint apontando apontando inconsistências no código.              |
| `lint:fix`      | Roda o ESLint corrigindo automaticamente os problemas encontrados.       |
| `test`          | Executa a suíte de testes com `vitest` em modo run (sem watch).           |
| `format`        | Formata todos os arquivos do projeto com `prettier --write`.              |

## Como Funciona

1. O ponto de entrada (`src/index.ts`) instancia o `CliController` e repassa os argumentos da linha de comando.
2. O `CliController` extrai dois argumentos: caminho do arquivo JSONL de entrada (obrigatório) e pasta de saída (opcional, padrão `sample_output`).
3. O `ProcessBatchUseCase` lê o arquivo entrada de forma streaming linha por linha através de `fs.createReadStream` + `readline`.
4. Cada linha é interpretada como um JSON (`ClubDTO`). Registros inválidos são descartados.
5. O `ClubValidatorService` normaliza e valida o campo `championship`, mantendo apenas entradas equivalentes a "Serie A" ou "Serie B".
6. Para cada clube válido, escreve-se uma linha em `clubs.csv`. Os jogadores associados são percorridos e escritos individualmente em `players.csv`.
7. O `CsvService` gerencia a criação das streams de escrita, dos cabeçalhos e do fechamento ao final.
8. O `format.ts` cuida de escaping CSV (RFC 4180), união das cores com pipe e parse seguro de JSON.
9. O `logger` (`pino-pretty`) exibe progresso e tempo total de processamento ao final.

## Estrutura de Arquivos

```
batch-processing/
├── src/
│   ├── config/
│   │   ├── index.ts
│   │   └── logger.ts
│   ├── controllers/
│   │   ├── cliController.ts
│   │   └── index.ts
│   ├── dto/
│   │   ├── clubDTO.ts
│   │   ├── playerDTO.ts
│   │   └── index.ts
│   ├── services/
│   │   ├── clubValidatorService.ts
│   │   ├── csvService.ts
│   │   └── index.ts
│   ├── usecases/
│   │   ├── processBatchUseCase.ts
│   │   └── index.ts
│   ├── utils/
│   │   ├── date.ts
│   │   ├── format.ts
│   │   └── index.ts
│   └── index.ts
├── test/
│   └── src/
│       ├── usecases/
│       │   └── processBatchUseCase.spec.ts
│       └── utils/
│           └── format.spec.ts
├── sample_output/
│   ├── clubs.csv
│   └── players.csv
├── .gitignore
├── .prettierrc
├── eslint.config.ts
├── tsconfig.json
├── tsconfig.test.json
├── package.json
└── package-lock.json
```
