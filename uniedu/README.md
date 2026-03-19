# UNIEDU — Plataforma de Integração Educacional

![UNIEDU](https://img.shields.io/badge/UNIEDU-Plataforma%20Educacional-0D3B8C?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

> Plataforma web de integração entre a **Prefeitura de Maricá**, a **Secretaria Municipal de Educação** e a **Universidade de Vassouras — Campus Maricá**.

---

## 📋 Sobre o Projeto

O UNIEDU é uma plataforma web que centraliza a comunicação e o compartilhamento de dados acadêmicos, administrativos e regulamentares entre as três instituições parceiras, digitalizando e agilizando processos antes feitos manualmente.

**Aluna:** Ana Carolina Siqueira Machado (Matrícula: 202515089)  
**Professor:** Cláudio Barral  
**Disciplina:** Gestão de Projetos — Universidade de Vassouras, Campus Maricá  
**Data:** 22/09/2025

---

## 🗂️ Estrutura de Arquivos

```
uniedu/
├── index.html          # Página inicial
├── login.html          # Tela de login (aluno, gestor, secretaria)
├── dashboard.html      # Dashboard com progresso e KPIs
├── alunos.html         # Cadastro e gestão de alunos + frequência
├── relatorios.html     # Envio de relatórios acadêmicos
├── bolsas.html         # Passaporte Universitário
├── contato.html        # Central de contato
├── css/
│   └── style.css       # Estilos globais responsivos
├── js/
│   ├── main.js         # Lógica JS, storage, toast, modal, forms
│   └── layout.js       # Injeção de nav e footer
└── README.md
```

---

## 🚀 Como Rodar Localmente

### Opção 1 — Abrir direto no navegador
Simplesmente dê dois cliques no arquivo `index.html`.  
> **Atenção:** O `sessionStorage` funciona normalmente, mas o `layout.js` pode não injetar o nav/footer em alguns navegadores via `file://`. Use a Opção 2 para resultado perfeito.

### Opção 2 — Live Server (Recomendado)
1. Instale a extensão **Live Server** no VS Code
2. Clique com o botão direito em `index.html`
3. Selecione **"Open with Live Server"**
4. Acesse `http://127.0.0.1:5500`

### Opção 3 — Python HTTP Server
```bash
cd uniedu
python3 -m http.server 8080
# Acesse: http://localhost:8080
```

---

## 🌐 Deploy no GitHub Pages

1. Crie um repositório público no GitHub (ex: `uniedu`)
2. Faça upload de todos os arquivos mantendo a estrutura de pastas
3. Vá em **Settings → Pages**
4. Em **Source**, selecione `Deploy from a branch`
5. Selecione `main` e pasta `/ (root)`
6. Clique em **Save**
7. Em alguns minutos, seu site estará em:
   ```
   https://SEU_USUARIO.github.io/uniedu/
   ```

---

## 📦 Deploy via Git (linha de comando)

```bash
# 1. Clone ou crie o repositório
git init
git remote add origin https://github.com/SEU_USUARIO/uniedu.git

# 2. Adicione os arquivos
git add .
git commit -m "feat: UNIEDU plataforma educacional v1.0"
git push -u origin main
```

Depois ative o **GitHub Pages** nas configurações do repositório.

---

## ✨ Funcionalidades

| Página | Descrição |
|--------|-----------|
| `index.html` | Landing page com informações do projeto, progresso e acesso rápido |
| `login.html` | Login com seleção de perfil (aluno, gestor, secretaria) |
| `dashboard.html` | KPIs dinâmicos, cronograma detalhado e orçamento |
| `alunos.html` | Cadastro de alunos, busca/filtro, registro de frequência |
| `relatorios.html` | Envio de relatórios acadêmicos com histórico |
| `bolsas.html` | Gestão de bolsas, pagamento semestral, verificação de elegibilidade |
| `contato.html` | Formulário de contato com histórico de mensagens |

---

## 🎨 Identidade Visual

| Cor | Hex | Uso |
|-----|-----|-----|
| Azul Maricá | `#0D3B8C` | Cor primária, headers, botões |
| Bordô Vassouras | `#8B1A2B` | Cor secundária, destaques |
| Ouro | `#C88B1A` | Acentos, destaques especiais |

---

## 📱 Responsividade

O site é totalmente responsivo com breakpoints em:
- **1024px** — Layout de sidebar passa para coluna única
- **768px** — Menu hambúrguer, grids passam para 1 coluna
- **480px** — Ajustes para telas muito pequenas

---

## 🔒 Armazenamento

Os dados são salvos no `sessionStorage` do navegador (apenas ilustrativo, sem backend).  
Os dados são perdidos ao fechar a aba — ideal para demonstração.

---

## 📄 Licença

Projeto acadêmico desenvolvido para a disciplina de Gestão de Projetos  
**Universidade de Vassouras — Campus Maricá · 2025**
