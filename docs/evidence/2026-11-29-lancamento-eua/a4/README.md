# Evidências visuais — EUA-A4 (piloto `m01` em `en-US`)

- **Data:** 2026-11-29
- **Estado:** `environment-blocked` (capturas ao vivo não geradas nesta sessão)
- **Roteiro preparado:** `radiant-app/.maestro/eua-a4-m01-en-us.yaml` (100% por IDs, `radiantLocale: 'en-US'`, `radiantReduceMotion: '1'`)

## Motivo do bloqueio de ambiente

Durante a execução do roteiro Maestro no simulador iOS 26.5 (`Radiant EUA-A3 local`, app `com.ascendcreative.radiant` instalado e Metro ativo na porta 8081), o driver XCTest do Maestro falhou por falta de espaço livre em disco no volume raiz (`171 MiB` disponíveis, 99% de uso; `LocalXCTestInstaller$IOSDriverTimeoutException` seguido de `no space left on device`).

O simulador e o servidor Metro foram encerrados para preservar o ambiente.

## Capturas pendentes para reproduzir após liberar espaço em disco

1. `m01-trilha.png` — trilha em `en-US` com títulos das 40 unidades e aulas da `m01` em inglês.
2. `m01-aula.png` — abertura da aula `m01-01` (*The Technologist's Role*) em `en-US`.
3. `m01-quiz.png` — interação `i1` da `m01-01` em `en-US` (controles e enunciado).
4. `m01-resultado.png` — resumo final da `m01-01` em `en-US` (`LessonSummary`).
5. `m01-revisao.png` — tela de revisão (`/review`) em `en-US`.

## Comando para capturar após liberar disco

```bash
# 1. Subir o Metro no Node 20 (em outro terminal)
cd radiant-app && EXPO_NO_DOTENV=1 npx expo start --dev-client --port 8081

# 2. Rodar o roteiro por IDs no simulador iOS com Radiant instalado
maestro --device <UDID> test \
  --test-output-dir docs/evidence/2026-11-29-lancamento-eua/a4 \
  radiant-app/.maestro/eua-a4-m01-en-us.yaml
```
