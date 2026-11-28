# Playwright Automation Testing - SauceDemo

Repository ini berisi proyek otomasi pengujian aplikasi SauceDemo menggunakan Playwright dengan JavaScript. Pengujian mencakup proses login, pengelolaan keranjang belanja, pengurutan produk, dan checkout.

## 1. Teknologi yang Digunakan

- JavaScript
- Node.js
- Playwright
- GitHub Actions
- SauceDemo

## 2. Cara Menjalankan Pengujian

### Instalasi Dependensi

```bash
npm ci
```

### Instalasi Browser

```bash
npx playwright install chromium firefox webkit
```

### Menjalankan Semua Pengujian

```bash
npx playwright test
```

### Menjalankan Pengujian Berdasarkan Browser

Chromium:

```bash
npx playwright test --project=chromium
```

Firefox:

```bash
npx playwright test --project=firefox
```

WebKit:

```bash
npx playwright test --project=webkit
```

### Membuka HTML Report

```bash
npx playwright show-report
```

## 3. Struktur Folder

```text
pw-saucedemo/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── pages/
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
├── tests/
│   ├── 01-login-pertama.spec.js
│   ├── fixtures.js
│   ├── login.spec.js
│   ├── checkout.spec.js
│   └── problem-user.spec.js
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

## 4. Pengujian Otomatis dengan GitHub Actions

Repository ini menggunakan GitHub Actions untuk menjalankan pengujian otomatis pada tiga browser, yaitu Chromium, Firefox, dan WebKit.

Workflow berjalan ketika terdapat push ke branch `main` atau pull request.

Setiap browser menjalankan pengujian secara terpisah menggunakan strategy matrix. Hasil pengujian disimpan dalam bentuk HTML Report sebagai artefak GitHub Actions.

## 5. Status Workflow

![Playwright Tests](https://github.com/rustitaayuni06/pw-saucedemo-6304240010/actions/workflows/playwright.yml/badge.svg)

## 6. Repository

GitHub Repository:

https://github.com/rustitaayuni06/pw-saucedemo-6304240010
