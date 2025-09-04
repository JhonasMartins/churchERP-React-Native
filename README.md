# Church Mobile - Sistema de Gestão para Igrejas

Desenvolvido por Codnodo Studio

Aplicativo mobile para gestão de igrejas evangélicas, desenvolvido em React Native para iOS e Android.

## Funcionalidades

- Dashboard com visão geral da igreja
- Gerenciamento de membros
- Controle de eventos
- Gestão financeira
- Administração de grupos e ministérios
- Coordenação de voluntários
- Registro de doações
- Pedidos de oração
- Biblioteca de mídias
- Relatórios e estatísticas
- Configurações personalizadas

## Tecnologias

- React Native
- Expo
- TypeScript
- React Navigation (Bottom Tabs)
- AsyncStorage para armazenamento local

## Instalação

1. Clone o repositório
2. Instale as dependências:
   ```bash
   npm install
   ```

## Executando o aplicativo

### Para iOS
```bash
npm run ios
```

### Para Android
```bash
npm run android
```

### Para Web
```bash
npm run web
```

## Estrutura do Projeto

```
app/
  (tabs)/                 # Navegação principal com tabs
    index.tsx             # Dashboard
    members/              # Gerenciamento de membros
      [id].tsx            # Detalhes do membro
    events/               # Eventos da igreja
    finance/              # Controle financeiro
    more/                 # Mais opções
      groups/             # Grupos e células
      ministries/         # Ministérios
      volunteers/         # Voluntários
      donations/          # Doações
      prayer-requests/    # Pedidos de oração
      media/              # Biblioteca de mídias
      reports/            # Relatórios
      settings/           # Configurações
components/               # Componentes reutilizáveis
constants/                # Cores e configurações
hooks/                    # Hooks personalizados
```

## Telas Implementadas

1. **Dashboard** - Visão geral com estatísticas e atividades recentes
2. **Membros** - Lista e gerenciamento de membros da igreja
3. **Eventos** - Calendário e programação de eventos
4. **Finanças** - Controle de dízimos, ofertas e despesas
5. **Mais Opções** - Acesso a funcionalidades adicionais:
   - Grupos
   - Ministérios
   - Voluntários
   - Doações
   - Pedidos de Oração
   - Mídia
   - Relatórios
   - Configurações

## Desenvolvimento

O aplicativo utiliza Expo Router para navegação, permitindo uma experiência de desenvolvimento otimizada com hot reloading.

## Contribuição

Desenvolvido por Codnodo Studio