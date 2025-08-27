# Laravel React Todo Application

Modern Todo alkalmazás Laravel backend és React frontend (Inertia.js) használatával.

## A Projektről

Ez egy teljes körű Todo kezelő alkalmazás, amely modern web technológiákat használ:

-   **Backend**: Laravel 11
-   **Frontend**: React 18 + Inertia.js
-   **Styling**: Tailwind CSS
-   **Adatbázis**: SQLite/MySQL
-   **Authentication**: Laravel Breeze

## Funkciók

### ✅ Alap CRUD műveletek

-   Todo létrehozása
-   Todo szerkesztése
-   Todo törlése
-   Todo lista megjelenítése

### 🎯 Speciális funkciók

-   **Fontossági szintek**: Alacsony, Közepes, Magas
-   **Határidő kezelés**: Opcionális due_date mező
-   **Állapot váltás**: Kész/Folyamatban checkbox-szal
-   **Modal-alapú UX**: Létrehozás és szerkesztés modal ablakokban
-   **Törlés megerősítés**: ConfirmationModal komponenssel

### 🎨 UI/UX jellemzők

-   Reszponzív design
-   Dark mode támogatás
-   Színkódolt prioritások
-   Smooth animációk és átmenetek
-   Felhasználóbarát modal-ok

## Telepítés

### Előfeltételek

-   PHP 8.2+
-   Composer
-   Node.js 18+
-   npm/yarn

### Lépések

1. **Repository klónozása**

```bash
git clone <repository-url>
cd Laravel-React-Todo
```

2. **Backend telepítés**

```bash
composer install
cp .env.example .env
php artisan key:generate
```

3. **Adatbázis beállítása**

```bash
php artisan migrate
php artisan db:seed
```

4. **Frontend telepítés**

```bash
npm install
```

5. **Fejlesztői szerver indítása**

```bash
# Terminal 1: Laravel szerver
php artisan serve

# Terminal 2: Vite dev szerver
npm run dev
```

## Használat

1. **Regisztráció/Bejelentkezés**: `/register` vagy `/login`
2. **Todo lista**: Az alkalmazás főoldala automatikusan a todo listát jeleníti meg
3. **Új todo**: "+ Új Todo" gomb → modal ablak nyílik
4. **Szerkesztés**: Todo elem mellett "✏️ Szerkesztés" gomb
5. **Törlés**: Todo elem mellett "🗑️ Törlés" gomb → megerősítő modal
6. **Állapot váltás**: Checkbox kattintásával kész/folyamatban

## Projekt Struktúra

### Backend (Laravel)

```
app/
├── Http/Controllers/
│   └── TodoController.php      # Todo CRUD műveletek
├── Models/
│   └── Todo.php               # Todo Eloquent model
database/
├── migrations/
│   └── *_create_todos_table.php
└── seeders/
    └── TodoSeeder.php
```

### Frontend (React)

```
resources/js/
├── Components/
│   ├── TodoItem.jsx           # Egy todo elem megjelenítése
│   ├── TodoForm.jsx           # Todo létrehozás/szerkesztés form
│   ├── Modal.jsx              # Base modal komponens
│   └── ConfirmationModal.jsx  # Törlés megerősítő modal
├── Pages/
│   └── Todos/
│       └── Index.jsx          # Todo lista oldal
└── Layouts/
    └── AuthenticatedLayout.jsx
```

## Fejlesztési Tapasztalatok

Ez a projekt tanulási célból készült, fókuszban:

-   Laravel + React (Inertia.js) integráció
-   Modern React patterns (hooks, komponens kompozíció)
-   Tailwind CSS styling
-   Modal-alapú UX tervezés
-   CRUD műveletek best practices

## Technológiai Stack

-   **Laravel 11**: Backend API és routing
-   **Inertia.js**: SPA-szerű élmény szerveroldali routing-gal
-   **React 18**: Modern frontend library
-   **Tailwind CSS**: Utility-first CSS framework
-   **Vite**: Modern build tool
-   **SQLite**: Fejlesztési adatbázis
