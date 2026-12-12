import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        login: resolve(__dirname, 'login.html'),
        signup: resolve(__dirname, 'signup.html'),
        home: resolve(__dirname, 'main.html'),
        search: resolve(__dirname, 'search.html'),
        filter: resolve(__dirname, 'filter.html'),
        booking: resolve(__dirname, 'booking.html'),
        payment: resolve(__dirname, 'payment.html'),
        cardpay: resolve(__dirname, 'Cardpay.html'),
        connection: resolve(__dirname, 'connection.html'),
        inbox: resolve(__dirname, 'inbox.html'),
        myprofile: resolve(__dirname, 'myprofile.html'),
        profile: resolve(__dirname, 'profile.html'),
        viewprofile: resolve(__dirname, 'viewprofile.html'),
      },
    },
  },
});