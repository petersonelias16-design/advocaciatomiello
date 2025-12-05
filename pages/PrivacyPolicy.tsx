import React from 'react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-heading font-bold mb-8">Política de Privacidade</h1>
        
        <div className="prose prose-neutral max-w-none">
          <p className="mb-4">
            A sua privacidade é importante para nós. É política do escritório <strong>TOMIELLO & SOLDAINI</strong> respeitar a sua privacidade em relação a qualquer informação sua que possamos coletar no site, e outros meios que possuímos e operamos.
          </p>

          <h3 className="text-xl font-bold mt-6 mb-3">1. Informações que coletamos</h3>
          <p className="mb-4">
            Solicitamos informações pessoais apenas quando realmente precisamos delas para lhe fornecer um serviço. Fazemo-lo por meios justos e legais, com o seu conhecimento e consentimento. Também informamos por que estamos coletando e como será usado.
          </p>

          <h3 className="text-xl font-bold mt-6 mb-3">2. Uso de Dados</h3>
          <p className="mb-4">
            Apenas retemos as informações coletadas pelo tempo necessário para fornecer o serviço solicitado. Quando armazenamos dados, protegemos dentro de meios comercialmente aceitáveis ​​para evitar perdas e roubos, bem como acesso, divulgação, cópia, uso ou modificação não autorizados.
          </p>

          <h3 className="text-xl font-bold mt-6 mb-3">3. Compartilhamento de Dados</h3>
          <p className="mb-4">
            Não compartilhamos informações de identificação pessoal publicamente ou com terceiros, exceto quando exigido por lei.
          </p>

          <h3 className="text-xl font-bold mt-6 mb-3">4. Cookies</h3>
          <p className="mb-4">
            O nosso site pode usar cookies para melhorar a experiência do usuário. Você é livre para recusar a nossa solicitação de informações pessoais, entendendo que talvez não possamos fornecer alguns dos serviços desejados.
          </p>

          <h3 className="text-xl font-bold mt-6 mb-3">5. Compromisso do Usuário</h3>
          <p className="mb-4">
            O usuário se compromete a fazer uso adequado dos conteúdos e da informação que o escritório oferece no site e com caráter enunciativo, mas não limitativo:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>Não se envolver em atividades que sejam ilegais ou contrárias à boa fé a à ordem pública;</li>
            <li>Não difundir propaganda ou conteúdo de natureza racista, xenofóbica, ou casas de apostas, jogos de sorte e azar, qualquer tipo de pornografia ilegal, de apologia ao terrorismo ou contra os direitos humanos;</li>
          </ul>

          <h3 className="text-xl font-bold mt-6 mb-3">6. Mais informações</h3>
          <p className="mb-4">
            Esperemos que esteja esclarecido e, como mencionado anteriormente, se houver algo que você não tem certeza se precisa ou não, geralmente é mais seguro deixar os cookies ativados, caso interaja com um dos recursos que você usa em nosso site.
          </p>
          <p className="mt-8 text-sm text-neutral-500">Esta política é efetiva a partir de Outubro/2023.</p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;