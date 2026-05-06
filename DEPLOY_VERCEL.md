# Deploy в Vercel (пошагово)

Ниже два варианта: через веб-интерфейс Vercel и через CLI.

## 0) Подготовка

1. Откройте терминал.
2. Перейдите в папку проекта:

```bash
cd "/Users/daurennabi/Desktop/Daniyar PRODUCT/alt-delivery-tracker"
```

3. Убедитесь, что проект собирается локально:

```bash
npm install
npm run build
```

Если сборка успешна, можно деплоить.

---

## Вариант A — через сайт Vercel (рекомендуется)

### 1. Залейте проект в GitHub

Если репозиторий еще не создан:

```bash
git init
git add .
git commit -m "feat: alternative React tracker prototype"
```

Создайте репозиторий на GitHub и добавьте remote:

```bash
git remote add origin <ВАШ_GITHUB_REPO_URL>
git branch -M main
git push -u origin main
```

### 2. Импортируйте проект в Vercel

1. Откройте [https://vercel.com/new](https://vercel.com/new)
2. Подключите GitHub-аккаунт (если еще не подключен).
3. Выберите ваш репозиторий с `alt-delivery-tracker`.

### 3. Проверьте Build Settings

Для Vite обычно подтягивается автоматически. Если нет — укажите вручную:

- **Framework Preset**: `Vite`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

### 4. Нажмите Deploy

После сборки получите production URL вида:

`https://<project-name>.vercel.app`

---

## Вариант B — через Vercel CLI

### 1. Установите CLI

```bash
npm i -g vercel
```

### 2. Логин

```bash
vercel login
```

### 3. Первый деплой

```bash
cd "/Users/daurennabi/Desktop/Daniyar PRODUCT/alt-delivery-tracker"
vercel
```

На вопросы ответьте:
- scope/team: ваш аккаунт
- link to existing project: `No` (если новый)
- project name: любой
- directory: текущая папка

### 4. Продакшн-деплой

```bash
vercel --prod
```

---

## Обновления после изменений

Если проект подключен к GitHub:
- каждый `git push` запускает новый deploy автоматически.

Если через CLI:
- запускайте `vercel --prod` после изменений.

---

## Частые проблемы

1. **Build failed**
   - проверьте локально `npm run build`
   - убедитесь, что Node.js не слишком старый (рекомендуется LTS 20+)

2. **Пустая страница после deploy**
   - проверьте, что Output Directory = `dist`
   - проверьте console в браузере

3. **Картинки с внешних URL не грузятся**
   - возможен hotlink block на источнике
   - в таком случае скачайте изображения в `public/images` и используйте локальные пути
