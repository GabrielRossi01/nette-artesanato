import { contact, footer } from "@/content/site";
import { FooterIcon } from "./icons";
import { LogoMark } from "./Logo";

const ico = "mt-[3px] shrink-0 text-ink-3";
const link = "no-underline transition-colors duration-160 ease-[ease] hover-fine:text-ink";
const h4 = "m-0 mb-4 font-body text-[12px] font-semibold tracking-[0.12em] text-ink-3 uppercase";

function Item({ icon, title, children }: { icon: React.ReactNode; title: React.ReactNode; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2.5">
      {icon}
      <span>
        <b className="block font-semibold text-ink">{title}</b>
        {children}
      </span>
    </li>
  );
}

/** Rodapé enxuto: marca, navegação e contato; embaixo só o crédito. */
export function Footer() {
  return (
    <footer id="rodape" className="border-t border-line pt-16 pb-8 text-[14px] text-ink-2">
      <div className="wrap">
        <div className="grid grid-cols-[1.3fr_1fr_1fr] gap-12 max-[900px]:grid-cols-2 max-[900px]:gap-10 max-[560px]:grid-cols-1">
          <div className="max-[900px]:col-span-2 max-[560px]:col-span-1">
            <a href="#top" aria-label={footer.brandLabel} className={`flex items-center gap-3 font-display text-[22px] font-semibold tracking-[-0.04em] ${link}`}>
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-blue">
                <LogoMark size={20} strokeWidth={30} dotR={19} />
              </span>
              nette
            </a>
            <p className="mt-4 mb-0 max-w-[36ch] leading-[1.6]">{footer.about}</p>
            <p className="mt-2 mb-0 font-serif text-[17px] leading-[1.6] text-ink italic">{footer.motto}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={contact.instagramUrl} target="_blank" rel="noopener" className={`inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-2 font-semibold text-ink ${link}`}>
                {FooterIcon.instagram()}
                {contact.instagramHandle}
              </a>
              <a href={contact.whatsappUrl} target="_blank" rel="noopener" className={`inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-2 font-semibold text-ink ${link}`}>
                {FooterIcon.chat()}
                WhatsApp
              </a>
            </div>
          </div>
          <nav aria-label={footer.navTitle}>
            <h4 className={h4}>{footer.navTitle}</h4>
            <ul className="m-0 grid list-none grid-cols-2 gap-x-6 gap-y-2.5 p-0">
              {footer.navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={link}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h4 className={h4}>{footer.contactTitle}</h4>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              <Item icon={FooterIcon.chat(ico)} title={<a href={contact.whatsappUrl} target="_blank" rel="noopener" className={link}>{contact.whatsappDisplay}</a>}>
                <a href={`mailto:${contact.email}`} className={link}>
                  {contact.email}
                </a>
              </Item>
              <Item icon={FooterIcon.pin(ico)} title={footer.area.title}>
                {footer.area.text}
              </Item>
              <Item icon={FooterIcon.check(ico)} title={footer.payment.title}>
                {footer.payment.text}
              </Item>
            </ul>
          </div>
        </div>
        <p className="mt-12 mb-0 border-t border-line pt-6 text-[13px] text-ink-3">
          {footer.copyright}
          <b className="font-semibold text-ink-2">{footer.owner}</b>
        </p>
      </div>
    </footer>
  );
}
