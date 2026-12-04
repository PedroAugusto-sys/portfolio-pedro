# 📸 Atualizar Foto de Perfil

## Status Atual
O sistema não conseguiu acessar automaticamente o arquivo `linkedin-photo.png` anexado.

## ✅ Solução Rápida (3 passos):

### 1️⃣ Coloque sua foto do LinkedIn no diretório do projeto
Salve o arquivo `linkedin-photo.png` na raiz do projeto `/workspace/`

### 2️⃣ Execute o script de otimização
```bash
cd /workspace
node optimize-photo.js linkedin-photo.png face
```

Isso irá:
- ✅ Redimensionar para 500x500px (qualidade alta)
- ✅ Criar versão WebP otimizada (menor tamanho, melhor performance)
- ✅ Criar versão PNG de fallback
- ✅ Salvar automaticamente em `/public/images/`

### 3️⃣ Atualizar o código para usar WebP (opcional, recomendado)
Edite `/src/components/Sections/About.tsx` e mude:
```typescript
// De:
<img src="/images/face.png" ... />

// Para:
<img src="/images/face.webp" ... />
```

---

## 🔧 Alternativa Manual (sem script):

Se preferir fazer manualmente:

1. Redimensione a foto para 500x500px
2. Salve como `/workspace/public/images/face.png` (sobrescreva a existente)
3. Ou converta para WebP e salve como `face.webp`
4. Commit e push

---

## 📦 O que já está pronto:

- ✅ Design atualizado (rounded corners, grayscale filter, border)
- ✅ Código preparado para aceitar PNG ou WebP
- ✅ Script de otimização instalado
- ✅ Branch e PR criados

## 🎯 Resultado Final:

A foto aparecerá como um retângulo arredondado de ~192x192px (mobile) a ~384x384px (desktop),
com filtro grayscale e borda sutil, integrado ao novo design system.

---

## 💡 Dica:

A imagem WebP terá ~60-70% menos tamanho que PNG, melhorando o carregamento da página.
