# SmartFutureFarmers — Mobile App

React Native + Expo app that talks to the existing SmartFutureFarmers Laravel
backend over a token-authenticated REST API (`routes/api.php` in the Laravel
project). It does not duplicate business logic — validation, pricing rules,
category mapping, weather fetching/caching, and messaging all still live in
Laravel.

## 1. Install dependencies

```bash
cd mobile-app
npm install
```

## 2. Point the app at your Laravel backend

```bash
cp .env.example .env
```

Edit `.env`:

- Testing on a physical phone with Expo Go: use your computer's LAN IP,
  e.g. `EXPO_PUBLIC_API_BASE_URL=http://192.168.1.50:8000/api`
  (`localhost` on the phone means the phone itself, not your computer).
- Testing on an Android emulator: `http://10.0.2.2:8000/api`
- Production: `https://yourdomain.com/api`

## 3. Run the Laravel backend (in the other project folder)

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan storage:link
php artisan serve --host=0.0.0.0 --port=8000
```

`--host=0.0.0.0` is required so your phone (on the same Wi-Fi) can reach it.

## 4. Run the mobile app

```bash
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iOS), or press
`a` / `i` for an emulator/simulator.

## Assets

Drop your real logo/branding files into `assets/` (`icon.png`,
`splash.png`, `adaptive-icon.png`, `favicon.png`). The uploaded website
project didn't include a dedicated logo file, so these are not included —
we did not want to invent a generic placeholder and pass it off as your
brand.
