import { observeReveals } from './shared/lib/reveal.js';
import { mountHero } from './features/hero/index.js';
import { mountCatalog } from './features/catalog/index.js';
import { mountEssences } from './features/essences/index.js';
import { mountCustomize } from './features/customize/index.js';
import { mountSpa } from './features/spa/index.js';
import { mountAtelier } from './features/atelier/index.js';
import { mountHowToOrder } from './features/how-to-order/index.js';
import { mountCart } from './features/cart/index.js';
import { mountWhatsappCheckout } from './features/whatsapp-checkout/index.js';
import { mountContact, mountFooter, mountWhatsappFab } from './features/contact/index.js';
import { startParallax } from './shared/lib/parallax.js';

const slot = (name) => document.querySelector(`[data-slice="${name}"]`);

mountHero(slot('hero'));
mountCatalog(slot('catalog'));
mountEssences(slot('essences'));
mountCustomize(slot('customize'));
mountSpa(slot('spa'));
mountAtelier(slot('atelier'));
mountHowToOrder(slot('how-to-order'));
mountContact(slot('contact'));
mountFooter(slot('footer'));
mountWhatsappFab(slot('whatsapp-fab'));
mountCart(slot('cart'));
mountWhatsappCheckout(document.querySelector('[data-slot="checkout"]'));

observeReveals();
startParallax();
