import { firebaseConfig } from './firebase-config.js';

const sdk = 'https://www.gstatic.com/firebasejs/13.5.1';

// Форма зʼявляється лише після того, як ви налаштували Firebase.
if (firebaseConfig.projectId) {
  const section = document.getElementById('contact');
  const form = document.getElementById('contact-form');
  const status = document.getElementById('status');
  const button = form.querySelector('button');
  section.hidden = false;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (data.website) return; // пастка для ботів
    button.disabled = true;
    status.textContent = 'Надсилаємо…';
    try {
      const { initializeApp, getApps } = await import(`${sdk}/firebase-app.js`);
      const { getFirestore, collection, addDoc, serverTimestamp } = await import(`${sdk}/firebase-firestore-lite.js`);
      const app = getApps()[0] ?? initializeApp(firebaseConfig);
      await addDoc(collection(getFirestore(app), 'messages'), {
        name: data.name.trim(),
        email: data.email.trim(),
        message: data.message.trim(),
        createdAt: serverTimestamp(),
      });
      form.reset();
      status.textContent = 'Дякую! Повідомлення надіслано.';
    } catch (error) {
      console.error(error);
      status.textContent = 'Не вдалося надіслати. Спробуйте ще раз.';
    } finally {
      button.disabled = false;
    }
  });
}
