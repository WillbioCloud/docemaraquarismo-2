import { posterRoot } from './aquarium';

const DEFAULT_WHATSAPP = '5561992860594';
const rawWhatsApp = (import.meta.env.VITE_WHATSAPP_NUMBER || DEFAULT_WHATSAPP).replace(/\D/g, '');
const rawInstagram = (import.meta.env.VITE_INSTAGRAM_HANDLE || 'docemar.aquarismo').replace(/^@/, '');

export const storeConfig = {
  name: 'Doce Mar Aquarismo',
  siteUrl: 'https://www.docemaraquarismo.com.br',
  instagramHandle: `@${rawInstagram}`,
  instagramUrl: `https://www.instagram.com/${rawInstagram}/`,
  whatsappNumber: rawWhatsApp,
  hasWhatsApp: rawWhatsApp.length >= 10,
};

export function optimizedStill(kind: 'hero' | 'ocean'): string {
  const name = kind === 'hero' ? 'aquarium-poster' : 'ocean';
  const base = `${posterRoot}/${name}-1376`;
  return `image-set(url("${base}.avif") type("image/avif"), url("${base}.webp") type("image/webp"))`;
}

export function buildWhatsAppUrl(message: string): string | null {
  if (!storeConfig.hasWhatsApp) return null;
  return `https://wa.me/${storeConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildProductQuestionMessage(productName: string, priceFormatted: string): string {
  return `Olá, Doce Mar Aquarismo! Tenho interesse em *${productName}* (${priceFormatted}) e gostaria de tirar uma dúvida sobre disponibilidade e envio.`;
}

export function buildOrderMessage(
  items: Array<{ name: string; qty: number; subtotal: string }>,
  totalFormatted: string,
  customer?: { name?: string; city?: string; delivery?: string; notes?: string }
): string {
  const lines = [
    'Olá, Doce Mar Aquarismo! Gostaria de finalizar este pedido pelo site:',
    '',
    ...items.map(item => `• ${item.qty}x ${item.name} — ${item.subtotal}`),
    '',
    `*Total estimado:* ${totalFormatted}`,
  ];
  if (customer?.name) lines.push(`*Nome:* ${customer.name}`);
  if (customer?.city) lines.push(`*Cidade/CEP:* ${customer.city}`);
  if (customer?.delivery) lines.push(`*Preferência:* ${customer.delivery}`);
  if (customer?.notes) lines.push(`*Observações:* ${customer.notes}`);
  return lines.join('\n');
}
