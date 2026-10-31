// Rodapé: mantém todos os links do site atual (malha de links internos) e o NAP do Google Meu Negócio.
import Link from "next/link";

export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="wrap">
        <div className="f-grid">
          <div className="f-brand">
            <span className="logo">
              <span className="logo-mark" aria-hidden="true">
                {Array.from({ length: 9 }).map((_, i) => (
                  <i key={i} />
                ))}
              </span>
              sisloc
            </span>
            <span>Fale com nossa equipe</span>
            <a className="f-phone" href="tel:+553132696600">+55 31 3269-6600</a>
            <span>Rua Sergipe, 1087, Funcionários, Belo Horizonte, MG, 30130-174</span>
          </div>
          <div>
            <h4>Produtos</h4>
            <ul>
              <li><Link href="/">Sisloc</Link></li>
              <li><a href="https://locsis.com/" target="_blank" rel="noopener">Locsis</a></li>
            </ul>
          </div>
          <div>
            <h4>Soluções</h4>
            <ul>
              <li><Link href="/solucoes/sisloc-sistema-de-gestao/">Sistema de gestão - ERP</Link></li>
              <li><Link href="/solucoes/forca-de-vendas/">CRM de Vendas</Link></li>
              <li><Link href="/solucoes/gestao-estrategica/">Gestão Estratégica</Link></li>
              <li><Link href="/solucoes/sisloc-services/">Serviços Operacionais</Link></li>
              <li><Link href="/solucoes/isa/">ISA · Inteligência Artificial</Link></li>
            </ul>
          </div>
          <div>
            <h4>Recursos</h4>
            <ul>
              <li><a href="/blog/">Blog</a></li>
              <li><a href="/blog/categoria/reforma-tributaria/">Reforma Tributária</a></li>
              <li><a href="https://sisloc.convagas.com.br/" target="_blank" rel="noopener">Seja um #sislocker</a></li>
              <li><a href="https://sislocacademy.com.br/" target="_blank" rel="noopener">Sisloc Academy</a></li>
              <li><Link href="/sobre-nos/">Sobre Nós</Link></li>
            </ul>
          </div>
        </div>
        <div className="f-bottom">
          <span>© Copyright 1991 – {year} | Sisloc Softwares. Todos os direitos reservados.</span>
          <Link href="/politica-de-privacidade/">Política de Privacidade</Link>
        </div>
      </div>
    </footer>
  );
}
