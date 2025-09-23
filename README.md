# 🎁 Sorteio de Amigo Invisível

Um aplicativo web simples e interativo para realizar sorteios de amigo invisível (ou amigo secreto) de forma divertida e animada.

## 📋 Como Usar

1. **Adicionar Participantes:**
   - Digite o nome de cada participante no campo de texto
   - Clique no botão "Adicionar" ou pressione Enter
   - O nome será adicionado à lista abaixo
   - Você precisa adicionar pelo menos 2 participantes

2. **Realizar o Sorteio:**
   - Após adicionar todos os participantes, clique no botão "Sortear"
   - Uma animação mostrará o processo de embaralhamento
   - O resultado final mostrará quem tirou quem no amigo invisível

## ✨ Funcionalidades

- **Validação de Nomes:**
  - Não permite adicionar nomes vazios
  - Não permite nomes duplicados
  - Exige no mínimo 2 participantes para o sorteio

- **Interface Amigável:**
  - Design limpo e intuitivo
  - Lista clara de participantes
  - Animações suaves nos resultados

- **Sorteio Justo:**
  - Usa o algoritmo Fisher-Yates para embaralhamento
  - Garante que ninguém tire a si mesmo
  - Todos os participantes são sorteados em um ciclo fechado

## 🎯 Como Funciona o Sorteio

1. O sistema embaralha aleatoriamente a lista de participantes
2. Cada pessoa tira a próxima pessoa da lista
3. O último participante tira o primeiro, fechando o ciclo
4. Uma animação divertida mostra o processo de sorteio
5. Os resultados aparecem na tela com uma animação suave

## 💡 Dicas

- Você pode usar Enter para adicionar nomes mais rapidamente
- Confira a lista de participantes antes de fazer o sorteio
- O botão de sortear fica desativado durante a animação
- Você pode fazer quantos sorteios quiser com a mesma lista

## 🛠️ Tecnologias Utilizadas

- HTML5
- CSS3 (com animações)
- JavaScript (Vanilla JS)
- Algoritmo Fisher-Yates para embaralhamento

## 🎨 Personalização

O projeto usa cores verdes por padrão, mas você pode personalizar facilmente editando o arquivo `style.css`:
- Cor principal: `#4CAF50`
- Cor de hover: `#45a049`
- Fundo: `#f4f4f9`
- Container: `#fff`

---

Desenvolvido com ❤️ para tornar os sorteios do amigo secreto mais divertidos!

