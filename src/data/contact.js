import { siFacebook, siInstagram, siTiktok } from 'simple-icons';

// Número do desenvolvedor no formato exigido pelo wa.me: país + DDD + número, só dígitos
const WHATSAPP_NUMBER = '5516996322641';

// Monta o link do WhatsApp com qualquer mensagem já preenchida
export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Link padrão usado nos CTAs de aula experimental
export const WHATSAPP_URL = buildWhatsAppUrl(
  'Olá! Quero agendar minha aula experimental gratuita na FORJA.',
);

// Telefone do desenvolvedor; e-mail e endereço são fictícios. Usados na seção Contato e no rodapé
export const CONTACT = {
  phone: '(16) 99632-2641',
  phoneHref: 'tel:+5516996322641',
  // .example é um domínio reservado (RFC 2606): nunca pertence a terceiros
  email: 'contato@forja.example',
  street: 'Rua Exemplo, 123',
  district: 'Bairro Exemplo, São Paulo – SP',
  zip: 'CEP 00000-000',
  // Página inicial do Maps, sem busca: o endereço fictício não pode levar a um local real
  mapsUrl: 'https://www.google.com/maps',
};

// Fonte única dos horários: os textos do site devem concordar com esta tabela
export const OPENING_HOURS = [
  { days: 'Segunda a sexta', hours: '5h às 23h' },
  { days: 'Sábado', hours: '7h às 20h' },
  { days: 'Domingo e feriados', hours: '8h às 14h' },
];

// Redes sociais: ícones de marca vêm do simple-icons (a lucide não inclui logos)
export const SOCIAL_LINKS = [
  { label: 'Instagram', url: 'https://www.instagram.com/', icon: siInstagram },
  { label: 'Facebook', url: 'https://www.facebook.com/', icon: siFacebook },
  { label: 'TikTok', url: 'https://www.tiktok.com/', icon: siTiktok },
];
