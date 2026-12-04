// Política de Privacidade: texto idêntico ao da página do site antigo (sisloc.com/politica-de-privacidade/,
// copiado em 04/12/2026), no mesmo endereço, porque os formulários do site apontam para cá.
// Revisão pendente com o jurídico/encarregado de dados (ferramentas usadas, data de atualização etc.):
// ao receber o texto novo, trocar só o conteúdo abaixo.
import type { ReactNode } from 'react';
import { JsonLd } from '@/components/seo/JsonLd';
import { pages } from '@/content/seo';
import { buildMetadata } from '@/lib/metadata';
import { breadcrumbSchema } from '@/lib/schema';

export const metadata = buildMetadata(pages.privacidade);

const EMAIL = 'ti@sisloc.com.br';

function Secao({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      {/* "!": o h2 global do site (títulos de seção grandes) fica fora das camadas e venceria as classes */}
      <h2 className="m-0! text-xl! leading-snug! font-extrabold tracking-tight sm:text-2xl!">
        {titulo}
      </h2>
      <div className="mt-3 space-y-4 text-base leading-relaxed text-ink-soft sm:text-lg">
        {children}
      </div>
    </section>
  );
}

export default function PoliticaDePrivacidadePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { label: 'Início', href: '/' },
          { label: 'Política de Privacidade', href: pages.privacidade.path },
        ])}
      />
      <article aria-labelledby="politica-titulo" className="px-4 py-section sm:px-6">
        <div className="mx-auto max-w-3xl">
          <h1 id="politica-titulo" className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Política de Privacidade
          </h1>
          <p className="mt-6 text-base leading-relaxed text-ink-soft sm:text-lg">
            A SISLOC respeita a privacidade de usuários do seu site e garante a segurança dos dados
            pessoais por ventura compartilhados em seus canais de comunicação oficiais, estando
            comprometida com a proteção dos dados pessoais que são compartilhados pelos usuários.
            Nesta Política de Privacidade você encontrará as principais informações sobre como e
            porque a SISLOC utiliza os dados pessoais compartilhados por você, conforme a Lei n.º
            13.709/2018 (Lei Geral de Proteção de Dados). Recomendamos a leitura cuidadosa deste
            documento. Ao aceitar esta Política, o usuário confere sua livre e expressa concordância
            com os termos aqui estipulados.
          </p>

          <Secao titulo="COLETA, UTILIZAÇÃO E ARMAZENAMENTO DOS DADOS PESSOAIS">
            <p>
              Os dados pessoais fornecidos por você no site da SISLOC contribuem para uma melhor
              prestação de nossos serviços e funcionalidades adequadas às necessidades de cada
              usuário e ainda nos ajudam a melhorar os nossos sites, tornando-os cada vez mais
              direcionado às necessidades e informações que os nossos usuários buscam. Os dados
              coletados poderão ser utilizados para as seguintes finalidades: Possibilitar ao
              usuário conhecer os serviços, diferenciais e novidades da SISLOC; Realização de
              cadastro dos usuários para ingresso no processo seletivo da SISLOC; Ações de
              Marketing, realização de pesquisas, ações de satisfação do usuário da SISLOC;
              Identificar os usuários que navegam nos sites e aperfeiçoar a experiência interativa
              durante a navegação em nosso site; Manter os dados de usuários atualizados. Os dados
              pessoais dos usuários são conservados pelo período estritamente necessário para cada
              uma das finalidades previstas nesta Política de Privacidade, bem como seu
              armazenamento será embasado nas bases legais autorizativas desta atividade, e serão
              automaticamente eliminados pela SISLOC, quando deixarem de ser úteis para os fins que
              foram coletados e não forem mais necessários para cumprir qualquer obrigação legal
              direcionada a SISLOC, ou, ainda, quando o usuário solicitar a sua eliminação, exceto
              se a manutenção do dado for expressamente autorizada por lei.
            </p>
          </Secao>

          <Secao titulo="SEGURANÇA DOS DADOS PESSOAIS">
            <p>
              A SISLOC faz os melhores esforços no sentido de preservar a sua privacidade e proteger
              os seus dados pessoais. Além de esforços técnicos, também adota medidas institucionais
              visando a proteção de dados pessoais, de modo que mantém programa de privacidade
              aplicado às suas atividades, constantemente atualizado.
            </p>
          </Secao>

          <Secao titulo="DIREITOS DOS USUÁRIOS ENQUANTO TITULARES DE DADOS">
            <p>
              O usuário poderá exercer seus direitos previstos na LGPD por meio de solicitação
              encaminhada ao e-mail:{' '}
              <a href={`mailto:${EMAIL}`} className="font-semibold text-ink underline">
                {EMAIL}
              </a>
            </p>
          </Secao>

          <Secao titulo="COOKIES">
            <p>
              A SISLOC utiliza cookies com o intuito de entender o comportamento do usuário no site,
              ajudando, assim, a medir a eficácia de campanhas publicitárias e pesquisas, bem como
              para personalizar a experiência do usuário. A aceitação ou não dos cookies pode ser
              livremente alterada nas configurações do navegador de cada usuário.
            </p>
          </Secao>

          <Secao titulo="DISPOSIÇÕES GERAIS">
            <p>
              Esta Política de Privacidade pode ser alterada a qualquer momento e com efeito
              imediato. Sendo assim, solicitamos que a revise com frequência para esclarecimentos e
              informações atualizadas.
            </p>
          </Secao>
        </div>
      </article>
    </>
  );
}
