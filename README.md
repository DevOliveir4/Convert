# 💱 Convert | Conversor de Moedas

![Preview do Projeto](https://img.shields.io/badge/Status-Concluído-success?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

Uma aplicação web prática e eficiente desenvolvida para converter valores de moedas estrangeiras (Dólar, Euro e Libra) para o Real Brasileiro (BRL). O projeto apresenta uma interface minimalista e funcional, focada em proporcionar uma conversão rápida e intuitiva, aplicando conceitos fundamentais de manipulação da DOM e lógica de programação.

🔗 **[Acessar a aplicação online](https://devoliveir4.github.io/Convert/)**

---

## 🎯 Funcionalidades

* **Conversão de Moedas:** Suporte para conversão de Dólar Americano (USD), Euro (EUR) e Libra Esterlina (GBP).
* **Validação de Entrada:** Filtro em tempo real que permite apenas a inserção de caracteres numéricos no campo de valor.
* **Cálculo Dinâmico:** Processamento imediato do valor convertido com base em taxas fixas predefinidas.
* **Exibição de Resultados:** Footer interativo que surge após o envio do formulário, exibindo a cotação utilizada e o valor final em Reais.
* **Tratamento de Erros:** Implementação de feedbacks no console e controle de estado visual para garantir a estabilidade da aplicação.
* **Layout Responsivo:** Design adaptável para uma experiência consistente em dispositivos móveis e desktops.

---

## 🚀 Tecnologias e Conceitos Aplicados

Este projeto foi construído utilizando os fundamentos do desenvolvimento web, sem dependências externas:

* **HTML5:** Estruturação semântica para acessibilidade e organização.
* **CSS3:** Estilização moderna com variáveis (Custom Properties), Flexbox para layout e animações de transição.
* **JavaScript (Vanilla JS):** 
  * Captura e escuta de eventos (`onsubmit`, `addEventListener`, `input`).
  * Manipulação dinâmica da DOM (`querySelector`, `getElementById`, `classList`).
  * Lógica de controle com `switch` para seleção de moedas.
  * Tratamento de exceções com blocos `try...catch`.
  * Expressões Regulares (Regex) para limpeza e validação de dados.
  * Formatação manual de strings para exibição monetária brasileira (substituição de pontos por vírgulas).
  * Template Literals para construção dinâmica de strings.

---

## ⚙️ Como executar o projeto localmente

1. Clone este repositório em sua máquina:
   ```bash
   git clone https://github.com/devoliveir4/Convert.git
   ```
2. Navegue até a pasta do projeto:
   ```bash
   cd Convert
   ```
3. Abra o arquivo `index.html` em seu navegador de preferência.
