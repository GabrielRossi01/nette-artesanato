import { contact, footer } from "@/content/site";
import { FooterIcon } from "./icons";
import { LogoMark } from "./Logo";

const ico = "mt-[3px] shrink-0 text-ink-3";
const link = "no-underline transition-colors duration-160 ease-[ease] hover-fine:text-ink";
const h4 = "m-0 mb-4 font-body text-[12px] font-semibold tracking-[0.12em] text-ink-3 uppercase";
const ul = "m-0 flex list-none flex-col gap-2.5 p-0";

function Item({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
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

export function Footer() {
  const o = footer.orders;
  return (
    <footer id="rodape" className="border-t border-line pt-[72px] pb-9 text-[14px] text-ink-2">
      <div className="wrap">
        <div className="grid grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-10 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
          <div>
            <a href="#top" aria-label={footer.brandLabel} className={`flex items-center gap-3 font-display text-[22px] font-semibold tracking-[-0.04em] ${link}`}>
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-blue">
                <LogoMark size={20} strokeWidth={30} dotR={19} />
              </span>
              nette
            </a>
            <p className="mt-4 mb-0 max-w-[34ch] leading-[1.6]">{footer.about}</p>
            <p className="mt-2.5 mb-0 max-w-[34ch] font-serif text-[17px] leading-[1.6] text-ink italic">{footer.motto}</p>
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener"
              className={`mt-[18px] inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-2.5 font-semibold text-ink ${link}`}
            >
              {FooterIcon.instagram()}
              {contact.instagramHandle}
            </a>
          </div>
          <div>
            <h4 className={h4}>{footer.navTitle}</h4>
            <ul className={ul}>
              {footer.navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={link}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className={h4}>{footer.contactTitle}</h4>
            <ul className={ul}>
              <Item icon={FooterIcon.chat(ico)} title="WhatsApp">
                <a href={contact.whatsappUrl} target="_blank" rel="noopener" className={link}>
                  {contact.whatsappDisplay}
                </a>
              </Item>
              <Item icon={FooterIcon.mail(ico)} title="E-mail">
                <a href={`mailto:${contact.email}`} className={link}>
                  {contact.email}
                </a>
              </Item>
              <Item icon={FooterIcon.pin(ico)} title={footer.workshop.title}>
                {footer.workshop.lines[0]}
                <br />
                {footer.workshop.lines[1]}
              </Item>
              <Item icon={FooterIcon.clock(ico)} title={footer.hours.title}>
                {footer.hours.lines[0]}
                <br />
                {footer.hours.lines[1]}
              </Item>
            </ul>
          </div>
          <div>
            <h4 className={h4}>{footer.ordersTitle}</h4>
            <ul className={ul}>
              <Item icon={FooterIcon.check(ico)} title={o.payment.title}>
                {o.payment.text}
              </Item>
              <Item icon={FooterIcon.truck(ico)} title={o.delivery.title}>
                {o.delivery.text}
              </Item>
              <Item icon={FooterIcon.calendar(ico)} title={o.deadlines.title}>
                {o.deadlines.before}
                <a href={o.deadlines.link.href} className={link}>
                  {o.deadlines.link.label}
                </a>
              </Item>
              <Item icon={FooterIcon.vase(ico)} title={o.vases.title}>
                {o.vases.text}
              </Item>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-line pt-6 text-[13px] text-ink-3">
          <span>
            {footer.copyright}
            <b className="font-semibold text-ink-2">{footer.owner}</b>
          </span>
          <span>{footer.madeIn}</span>
          <span>
            <a href="#top" className="no-underline">
              {footer.backToTop}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
