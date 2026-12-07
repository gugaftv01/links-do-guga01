/* Firebase da página de links: projeto "links-do-guga".
   A página lê o Realtime Database no caminho /links e atualiza ao vivo.
   Essas chaves são públicas por natureza: quem protege o banco são as regras. */
window.FIREBASE_LINKS = {
  caminho: "links",
  config: {
    apiKey: "AIzaSyB1eqQkyqe5_cKfgyawo-m6y-3oFAEeciM",
    authDomain: "links-do-guga.firebaseapp.com",
    // Endereço padrão do banco criado nos Estados Unidos (us-central1).
    // Se o banco for criado em outra região, troque pelo endereço que aparece
    // no topo da aba "Dados" do Realtime Database.
    databaseURL: "https://links-do-guga-default-rtdb.firebaseio.com",
    projectId: "links-do-guga",
    storageBucket: "links-do-guga.firebasestorage.app",
    messagingSenderId: "724617889648",
    appId: "1:724617889648:web:f63cfea934dc8b45b8b1b5",
    measurementId: "G-Q34D8XMR5X",
  },
};
