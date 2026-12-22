// Cole aqui o "ICE Servers Array" do Metered.
// Caminho: dashboard.metered.ca > TURN Server > Add Credential > Show ICE Servers Array.
// Enquanto a lista estiver vazia, o sistema usa só a conexão direta, que pode falhar entre celular e computador.
// Exemplo (troque pelos dados que o painel mostrar):
// window.ICE_SERVERS = [
//   { urls: "stun:stun.relay.metered.ca:80" },
//   { urls: "turn:standard.relay.metered.ca:80", username: "SEU_USUARIO", credential: "SUA_SENHA" },
//   { urls: "turn:standard.relay.metered.ca:443", username: "SEU_USUARIO", credential: "SUA_SENHA" },
//   { urls: "turns:standard.relay.metered.ca:443?transport=tcp", username: "SEU_USUARIO", credential: "SUA_SENHA" }
// ];
window.ICE_SERVERS = [];

// LINK DO VÍDEO (Cloudinary, plano grátis):
// 1) Crie uma conta em cloudinary.com e anote o "cloud name" que aparece no painel.
// 2) Vá em Settings > Upload > Upload presets > Add upload preset, escolha Signing Mode: Unsigned e salve. Anote o nome do preset.
// 3) Preencha os dois campos abaixo. Sem isso, o sistema tenta enviar o vídeo direto para o celular, o que pode falhar.
window.CLOUDINARY = { cloud: "", preset: "jilu0zjl" };
