# 🎬 Rede Social de Filmes - Guia de Instalação e Execução

## 📋 Sobre o Projeto

A **Rede Social de Filmes** é uma aplicação web moderna desenvolvida em React que permite aos usuários compartilhar suas opiniões sobre filmes, criar listas personalizadas, avaliar filmes e interagir com outros cinéfilos. O projeto foi criado com base em um design do Figma e implementa uma interface rica e interativa para amantes do cinema.

### ✨ Principais Funcionalidades

- **Feed Social**: Timeline com atividades dos usuários (avaliações, listas, badges)
- **Avaliação de Filmes**: Sistema de rating com estrelas e comentários
- **Listas Personalizadas**: Criação e compartilhamento de listas temáticas
- **Sistema de Badges**: Conquistas baseadas em atividades do usuário
- **Trending**: Filmes em alta e tendências
- **Perfil de Usuário**: Página personalizada com histórico de atividades
- **Interface Responsiva**: Design adaptável para diferentes dispositivos

### 🛠️ Tecnologias Utilizadas

- **React 18.3.1** - Biblioteca principal para interface
- **TypeScript** - Tipagem estática
- **Vite 6.3.5** - Build tool e dev server
- **React Router 7.13.0** - Roteamento SPA
- **Tailwind CSS 4.1.12** - Framework CSS utilitário
- **Radix UI** - Componentes acessíveis e customizáveis
- **Lucide React** - Ícones modernos
- **Material-UI** - Componentes adicionais
- **Framer Motion** - Animações fluidas

## 🚀 Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:

### Node.js (Versão 18 ou superior)
```bash
# Verificar versão instalada
node --version
npm --version
```

**Instalação do Node.js:**
- **Windows**: Baixe em [nodejs.org](https://nodejs.org/)
- **macOS**: `brew install node` ou baixe em [nodejs.org](https://nodejs.org/)
- **Linux (Ubuntu/Debian)**: 
  ```bash
  curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
  sudo apt-get install -y nodejs
  ```

### Git (Opcional, para clonar o repositório)
```bash
# Verificar se está instalado
git --version
```

## 📦 Instalação

### 1. Obter o Código

Se você tem acesso ao repositório Git:
```bash
git clone [URL_DO_REPOSITORIO]
cd movie-front
```

Ou se você já tem os arquivos, navegue até a pasta do projeto:
```bash
cd caminho/para/movie-front
```

### 2. Instalar Dependências

O projeto usa **npm** como gerenciador de pacotes. Execute:

```bash
npm install
```

Este comando irá instalar todas as dependências listadas no `package.json`, incluindo:
- Bibliotecas do React e React DOM
- Componentes UI (Radix UI, Material-UI)
- Ferramentas de build (Vite, Tailwind CSS)
- Utilitários diversos

**Tempo estimado**: 2-5 minutos (dependendo da velocidade da internet)

### 3. Verificar Instalação

Após a instalação, você deve ver uma pasta `node_modules` criada no diretório do projeto.

## 🏃‍♂️ Executando o Projeto

### Modo Desenvolvimento

Para iniciar o servidor de desenvolvimento:

```bash
npm run dev
```

**O que acontece:**
- Vite inicia o servidor de desenvolvimento
- A aplicação fica disponível em `http://localhost:5173`
- Hot reload ativado (mudanças no código são refletidas automaticamente)
- Console mostra logs de desenvolvimento

**Saída esperada:**
```
  VITE v6.3.5  ready in 1234 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

### Acessar a Aplicação

Abra seu navegador e acesse: `http://localhost:5173`

Você verá a interface da rede social de filmes com:
- Feed principal com posts de usuários
- Navegação lateral com seções (Feed, Filmes, Listas, Trending, Perfil)
- Interface dark com tema gaming/cinema

## 🏗️ Build para Produção

Para criar uma versão otimizada para produção:

```bash
npm run build
```

**O que acontece:**
- Vite compila e otimiza todos os arquivos
- Gera pasta `dist/` com arquivos estáticos
- Minifica CSS e JavaScript
- Otimiza imagens e assets

Os arquivos gerados na pasta `dist/` podem ser servidos por qualquer servidor web estático.

## 📁 Estrutura do Projeto

```
movie-front/
├── src/
│   ├── app/
│   │   ├── components/          # Componentes reutilizáveis
│   │   │   ├── ui/             # Componentes base (botões, inputs, etc.)
│   │   │   ├── figma/          # Componentes específicos do Figma
│   │   │   └── Layout.tsx      # Layout principal da aplicação
│   │   ├── pages/              # Páginas da aplicação
│   │   │   ├── Feed.tsx        # Página principal (timeline)
│   │   │   ├── Movies.tsx      # Catálogo de filmes
│   │   │   ├── Lists.tsx       # Listas de usuários
│   │   │   ├── Trending.tsx    # Filmes em alta
│   │   │   └── Profile.tsx     # Perfil do usuário
│   │   ├── App.tsx             # Componente raiz
│   │   └── routes.tsx          # Configuração de rotas
│   ├── styles/                 # Arquivos de estilo
│   │   ├── index.css          # Estilos globais
│   │   ├── tailwind.css       # Configuração Tailwind
│   │   ├── theme.css          # Variáveis de tema
│   │   └── fonts.css          # Fontes customizadas
│   └── main.tsx               # Ponto de entrada da aplicação
├── guidelines/                 # Diretrizes do projeto
├── package.json               # Dependências e scripts
├── vite.config.ts            # Configuração do Vite
├── postcss.config.mjs        # Configuração PostCSS
└── index.html                # Template HTML
```

## 🎨 Personalização

### Tema e Cores

O projeto usa um sistema de cores customizado definido em `src/styles/theme.css`:
- **Primária**: `#ff6b9d` (Rosa vibrante)
- **Secundária**: `#ffd700` (Dourado)
- **Background**: `#0f1324` (Azul escuro)
- **Cards**: `#1a1f3a` (Azul médio)

### Componentes UI

Os componentes estão organizados em `src/app/components/ui/` e seguem o padrão:
- Baseados em Radix UI para acessibilidade
- Estilizados com Tailwind CSS
- Totalmente customizáveis via props

## 🔧 Solução de Problemas

### Erro: "Cannot find module"
```bash
# Limpar cache e reinstalar
rm -rf node_modules package-lock.json
npm install
```

### Porta já em uso
```bash
# Usar porta específica
npm run dev -- --port 3000
```

### Problemas de TypeScript
```bash
# Verificar tipos
npx tsc --noEmit
```

### Build falha
```bash
# Verificar dependências
npm audit
npm audit fix
```

## 📱 Compatibilidade

### Navegadores Suportados
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Dispositivos
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🤝 Contribuição

Para contribuir com o projeto:

1. Faça um fork do repositório
2. Crie uma branch para sua feature (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

## 📄 Licença

Este projeto é baseado no design disponível em: https://www.figma.com/design/rI9Tlzy1AtExRAQGfIFsge/Rede-Social-de-Filmes

## 🆘 Suporte

Se encontrar problemas:

1. Verifique se todas as dependências estão instaladas
2. Confirme que está usando Node.js 18+
3. Limpe o cache: `npm cache clean --force`
4. Reinstale dependências: `rm -rf node_modules && npm install`

---

**Desenvolvido com ❤️ para amantes do cinema** 🎬