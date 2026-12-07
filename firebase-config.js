/* Firebase da página de links.
   Usa o Realtime Database do projeto guga-ftv (o mesmo do Chaveamento),
   no caminho /links. Essas chaves são públicas por natureza: quem protege
   o banco são as regras (só os admins podem escrever). */
window.FIREBASE_LINKS = {
  caminho: "links",
  config: {
    apiKey: "AIzaSyCQqiT9b3OsCmp7NUfwCGcxmJPz1gqs6wQ",
    authDomain: "guga-ftv.firebaseapp.com",
    databaseURL: "https://guga-ftv-default-rtdb.firebaseio.com",
    projectId: "guga-ftv",
    storageBucket: "guga-ftv.firebasestorage.app",
    messagingSenderId: "188003144242",
    appId: "1:188003144242:web:2d5c37c4ddca7aeaf6a22b",
  },
};
