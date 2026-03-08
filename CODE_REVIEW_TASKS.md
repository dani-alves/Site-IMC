# Revisão da base de código: problemas encontrados e tarefas sugeridas

## 1) Tarefa de correção de erro de digitação
**Problema:** texto com acentuação incorreta em conteúdo visível ao usuário.

- `Atividade Fisica` deveria ser `Atividade Física`.
- `proteinas` deveria ser `proteínas`.

**Tarefa sugerida:**
> Corrigir acentuação e ortografia dos textos da seção de dicas para garantir qualidade de conteúdo em português (ex.: "Atividade Física" e "proteínas").

---

## 2) Tarefa de correção de bug
**Problema:** a lógica de classificação de IMC usa limites `24.9`, `29.9`, `34.9` e `39.9`, o que cria faixas de transição incorretas (por exemplo, `24.95` já cai como "Sobrepeso", quando o limite médico usual é `< 25`).

**Tarefa sugerida:**
> Ajustar os limites de classificação para valores canônicos (`< 18.5`, `< 25`, `< 30`, `< 35`, `< 40`, `>= 40`) e cobrir os pontos de fronteira com testes automatizados.

---

## 3) Tarefa para comentário de código / discrepância de documentação
**Problema:** o README descreve `icons/` como "Ícones SVG", mas os arquivos versionados são PNG (`correct.png` e `calcular.png`). Isso gera discrepância entre documentação e repositório.

**Tarefa sugerida:**
> Atualizar a seção "Estrutura do Projeto" no README para refletir corretamente o formato dos ativos em `icons/` (PNG), ou migrar os ícones para SVG e manter a documentação atual.

---

## 4) Tarefa de melhoria de testes
**Problema:** não há suíte de testes automatizados para a regra de cálculo/classificação do IMC.

**Tarefa sugerida:**
> Extrair a lógica de cálculo/classificação para uma função pura (ex.: `calcularImc(peso, alturaCm)`), adicionar testes unitários cobrindo entradas inválidas e fronteiras (18.5, 25, 30, 35, 40), e validar também o arredondamento exibido.
