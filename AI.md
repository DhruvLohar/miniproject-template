# AI Integration Guidelines (Template Standard)

Use this template for AI features in a predictable, scalable way.

> Context-doc policy: Do not create additional context `.md` files beyond `BACKEND.md`, `FRONTEND.md`, and `AI.md`. Keep these three files updated whenever new logic is added or curated for the project.

## 1) Decision Rule

If a task can be solved by an LLM (text generation, extraction, classification, summarization, formatting, reasoning), implement it as:

- **One API route** in `app/api/ai/route.ts`
- **Google Gen AI only** (no mixed providers)
- **Structured JSON output only**

## 2) Backend Contract

### Route
- `POST /api/ai`

### Request shape
```json
{
  "task": "string",
  "input": {},
  "context": {}
}
```

### Response shape (always)
```json
{
  "success": true,
  "data": {},
  "error": null,
  "meta": {
    "model": "string",
    "latencyMs": 0
  }
}
```

If failing:
```json
{
  "success": false,
  "data": null,
  "error": {
    "code": "AI_ERROR",
    "message": "string"
  },
  "meta": {
    "model": "string",
    "latencyMs": 0
  }
}
```

## 3) Frontend Integration Rule

Do not call `/api/ai` directly from UI components.

Use TanStack Query wrapper(s):
- `hooks/useAi.ts` for query/mutation wrappers
- UI components consume hook state only (`isPending`, `error`, `data`)

## 4) File Organization Standard

```text
src/
├── app/api/ai/route.ts          # Google Gen AI route handler
├── hooks/useAi.ts               # TanStack AI wrappers
├── components/custom/ai/        # AI feature UI
└── lib/ai/
    ├── client.ts                # Google Gen AI client setup
    ├── prompts.ts               # prompt templates
    ├── schema.ts                # zod schemas for request/response
    └── mapper.ts                # model output -> strict JSON mapping
```

## 5) For Core ML / Non-LLM Components

If the request is true ML/AI system work (training/inference pipelines, embeddings infra, vector stores, custom models), do not hide setup details. Document exactly:

- which files users must download
- source links for those files
- expected folder locations
- environment variables
- startup commands

Recommended structure:
```text
ml/
├── models/        # downloaded checkpoints/weights
├── data/          # datasets
├── notebooks/     # exploration/training notebooks
├── scripts/       # preprocessing/train/infer scripts
└── README.md      # exact download + setup instructions
```

Keep LLM route logic and core ML assets clearly separated.
