export const site = {
  name: "Gilmara Braga Bentes",
  profession: "Nutricionista",
  title: "Gilmara Braga Bentes | Nutricionista em Manaus — saúde da mulher e nutrição oncológica funcional",
  // WhatsApp confirmado no link da bio do Instagram (@gilmarabraga.nutri):
  // https://api.whatsapp.com/send?phone=5592986103924
  phone: "5592986103924",
  displayPhone: "(92) 98610-3924",
  contactUrl: "https://api.whatsapp.com/send?phone=5592986103924",
  instagram: "https://www.instagram.com/gilmarabraga.nutri/",
  instagramHandle: "@gilmarabraga.nutri",
  description:
    "Gilmara Braga Bentes, nutricionista em Manaus (AM). Saúde da mulher, nutrição clínica e fito funcional e nutrição oncológica funcional, com atendimento no Instituto Integralle, no Dom Pedro I.",
};

export function bookingLink(kind?: "presencial" | "geral") {
  const message =
    kind === "presencial"
      ? "Olá, Gilmara! Vim pelo seu site e gostaria de agendar uma consulta no Instituto Integralle."
      : "Olá, Gilmara! Vim pelo seu site e gostaria de agendar uma consulta.";
  return `${site.contactUrl}&text=${encodeURIComponent(message)}`;
}
