import { test, expect, PASSWORD } from './fixtures.js';

const users = [
  { username: 'standard_user', expectedToFail: false },
  { username: 'problem_user', expectedToFail: true },
];

for (const user of users) {
  test(`checkout dan pengurutan harga: ${user.username}`, async ({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {

    // Test problem_user diharapkan gagal karena bug aplikasi.
    test.fail(
      user.expectedToFail,
      'problem_user digunakan untuk mendeteksi bug pengurutan harga.'
    );

    // Login menggunakan akun yang sedang diuji.
    await loginPage.goto();
    await loginPage.login(user.username, PASSWORD);

    // Urutkan harga dari termurah.
    await inventoryPage.sortBy('lohi');

    // Periksa apakah harga benar-benar terurut.
    const teksHarga = await inventoryPage.itemPrices.allTextContents();
    const harga = teksHarga.map((teks) =>
      parseFloat(teks.replace('$', ''))
    );
    const hargaTerurut = [...harga].sort((a, b) => a - b);

    expect(harga).toEqual(hargaTerurut);

    // Lanjutkan proses checkout.
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();

    await checkoutPage.fillInformation({
      firstName: 'Budi',
      lastName: 'Santoso',
      postalCode: '28711',
    });

    // Pastikan sudah berada di halaman Checkout: Overview.
    await expect(page.getByTestId('title')).toHaveText('Checkout: Overview');
  });
}
