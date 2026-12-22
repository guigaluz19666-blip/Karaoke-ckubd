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
window.CLOUDINARY = { cloud: "qjdit3la", preset: "jilu0zjl" };

// E-MAIL COM O LINK DO VÍDEO (EmailJS, plano grátis: 200 e-mails por mês, sem anexos):
// 1) Crie uma conta em emailjs.com e conecte seu e-mail em Email Services. Anote o Service ID.
// 2) Em Email Templates crie um modelo. No campo To Email escreva {{to_email}}. No texto use {{singer}}, {{title}}, {{score}} e {{link}}. Anote o Template ID.
// 3) Em Account > General copie a Public Key.
// 4) Preencha abaixo. Se ficar vazio, nenhum e-mail é enviado.
window.EMAILJS = { service: "service_rj9hvyk", template: "template_4x31r6m", key: "vT0yYWDXZ4SuLOf_R" };
