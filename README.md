# TechFix | Sistema de Assistência Técnica

Sistema web para gerenciar uma assistência técnica: cadastro de clientes, equipamentos e ordens de serviço, com painel que mostra os números atualizados automaticamente.

Projeto de estudo feito com HTML, CSS e JavaScript puro, sem frameworks.

## Funcionalidades

- **Clientes:** cadastro com nome, telefone e e-mail, e exclusão com confirmação
- **Equipamentos:** cadastro com tipo, marca/modelo e defeito relatado, sempre ligado a um cliente
- **Ordens de serviço:** abertas a partir de um equipamento, com valor do serviço e status (Aberta, Em análise, Em reparo, Pronta, Entregue)
- **Painel:** total de clientes, total de equipamentos, ordens em aberto e faturamento (soma das ordens entregues)
- **Proteção dos dados:** não é possível excluir um cliente que tem equipamentos, nem um equipamento que tem ordens de serviço
- **Dados salvos no navegador:** as informações continuam após recarregar a página

## Tecnologias

- HTML5
- CSS3 (layout com Flexbox e Grid, tema escuro e responsivo)
- JavaScript (DOM, eventos e `localStorage`)
- Git e GitHub

## Como rodar

1. Clone o repositório:

   ```bash
   git clone https://github.com/dhyenno/techfix-assistencia.git
   ```

2. Abra a pasta `techfix-assistencia`.
3. Abra o arquivo `index.html` no navegador (ou use a extensão Live Server do VS Code).

Não é necessário instalar nada.

## Estrutura do projeto

```
techfix-assistencia/
├── index.html        # estrutura da página e janelas de cadastro
├── style.css         # estilos
├── script.js         # clientes
├── equipamentos.js   # equipamentos
└── ordens.js         # ordens de serviço e painel
```

## Limitações atuais

- Os dados ficam apenas no navegador (`localStorage`). Se o histórico for limpo, eles são perdidos.
- Não há login nem controle de usuários.
- Ainda não é possível editar registros, apenas cadastrar e excluir.

## Próximos passos

- [ ] Servidor e banco de dados
- [ ] Login com perfis de acesso
- [ ] Editar clientes, equipamentos e ordens
- [ ] Busca e filtros
- [ ] Comprovante da ordem de serviço para impressão
- [ ] Menu lateral com uma tela para cada seção

## Autor

Feito por **Dhyenno**.
