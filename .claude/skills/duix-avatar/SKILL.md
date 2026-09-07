# Duix Avatar — Skill de Integração

Fonte: https://github.com/duixcom/duix-avatar

Duix.Avatar é um toolkit open-source de avatar AI para geração offline de vídeo e clonagem de humanos digitais. Este skill descreve como integrar a API local e a API cloud do Duix nos projetos.

## Modos de Uso

| Modo | Quando usar |
|------|-------------|
| **Self-hosted (Docker local)** | Controle total, personalização, sem custo de API |
| **API Cloud (duix.com)** | Integração rápida, sem GPU, SLA enterprise |

Documentação da API cloud: https://docs.duix.com/api-reference/api/Introduction

---

## Self-hosted: Serviços Docker

```bash
docker pull guiji2025/fun-asr
docker pull guiji2025/fish-speech-ziming
docker pull guiji2025/duix.avatar
```

Após subir os containers, os serviços ficam disponíveis em `http://127.0.0.1`.

---

## APIs Locais

### 1. Síntese de Áudio

**POST** `http://127.0.0.1:18180/v1/invoke`

```json
{
  "speaker": "<uuid>",
  "text": "Texto a sintetizar",
  "format": "wav",
  "topP": 0.7,
  "max_new_tokens": 1024,
  "chunk_length": 100,
  "repetition_penalty": 1.2,
  "temperature": 0.7,
  "need_asr": false,
  "streaming": false,
  "is_fixed_seed": 0,
  "is_norm": 0,
  "reference_audio": "<voice.asr_format_audio_url>",
  "reference_text": "<voice.reference_audio_text>"
}
```

> `reference_audio` e `reference_text` vêm da resposta do treinamento de modelo de voz.

---

### 2. Síntese de Vídeo

**POST** `http://127.0.0.1:8383/easy/submit`

```json
{
  "audio_url": "<caminho_do_audio>",
  "video_url": "<caminho_do_video>",
  "code": "<uuid>",
  "chaofen": 0,
  "watermark_switch": 0,
  "pn": 1
}
```

**GET** `http://127.0.0.1:8383/easy/query?code=<taskCode>`

Retorna o progresso da síntese. Poll até `status === 'done'`.

---

## Fluxo de Integração (Frontend → Duix)

```
1. Usuário envia texto
2. POST /v1/invoke → recebe URL do áudio sintetizado
3. POST /easy/submit com audio_url + video_url do avatar → recebe taskCode
4. GET /easy/query?code=taskCode (polling) → aguarda status 'done'
5. Exibe o vídeo gerado
```

## Idiomas Suportados

Inglês, Japonês, Coreano, Chinês, Francês, Alemão, Árabe, Espanhol.

## Notas

- Requer GPU NVIDIA (RTX 4070+ recomendado) para deployment local.
- O avatar funciona 100% offline — sem transmissão de dados externos.
- Para uso comercial com mais de 100.000 usuários ou receita acima de USD 10M/ano, é necessário assinar acordo de licença comercial.
