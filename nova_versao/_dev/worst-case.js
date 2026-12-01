/* Pior caso realista do modelo Arantes (só desenvolvimento; não publicar).
   O conteúdo é o que uma clínica de verdade entregaria: nomes completos, registros com dois RQE, tratamentos com
   nome técnico, e-mail de domínio longo. Nada de "aaaa": cada valor existe em algum site de dermatologia real. */
(function () {
  var WORST = [
    // [seletor, índice (ou 'all'), HTML]
    ['.header .brand__name', 0, 'BITTENCOURT ALBUQUERQUE'],
    ['.header .brand__sub', 0, 'Dermatologia Clínica, Cirúrgica e Estética'],
    ['.footer .brand__name', 0, 'BITTENCOURT ALBUQUERQUE'],
    ['.footer .brand__sub', 0, 'Dermatologia Clínica, Cirúrgica e Estética'],
    ['.header__cta', 0, 'Agendar consulta dermatológica'],
    ['.hero .label', 0, 'Barra da Tijuca · Rio de Janeiro · Desde 1998'],
    ['#hero-title', 0, 'Dermatologia clínica, cirúrgica e estética <em>para a pele de toda a família,</em> com critério.'],
    ['.authority li', 0, 'Membro titular da Sociedade Brasileira de Dermatologia e da Sociedade Brasileira de Cirurgia Dermatológica'],
    ['.step .h3', 0, 'Diagnóstico dermatológico completo'],
    ['.step__when', 0, 'Primeira consulta · 90 minutos, presencial ou por teleconsulta'],
    // Tratamentos: misturados, como dados reais (um nome técnico enorme, um de uma palavra, uma descrição longa)
    ['.t-row .h3', 0, 'Bioestimuladores de colágeno (ácido poli-L-láctico e hidroxiapatita de cálcio)'],
    ['.t-row .h3', 1, 'Peeling'],
    ['.t-row .h3', 2, 'Laser de CO₂ fracionado e radiofrequência microagulhada'],
    ['.t-row__desc', 3, 'Linhas de expressão da testa, da glabela e ao redor dos olhos, bruxismo e hiperidrose axilar e palmar, sempre com doses que preservam o movimento natural do rosto e reavaliação em quinze dias.'],
    ['.t-row .h3', 4, 'Microagulhamento robótico com drug delivery'],
    // Corpo clínico
    ['#medica-title', 0, 'Dra. Maria Eduarda Cavalcanti de Albuquerque Bittencourt'],
    ['.doctor__role', 0, 'Dermatologista e cirurgiã dermatológica, fundadora e responsável técnica'],
    ['.doctor li', 0, 'Mestrado e doutorado em Ciências Médicas (Dermatologia) pela Universidade Federal do Rio de Janeiro'],
    ['.doctor li', 4, '<span class="reg">CRM-RJ&nbsp;52.123456-7</span> · <span class="reg">RQE&nbsp;12345</span> · <span class="reg">RQE&nbsp;67890</span>'],
    ['.team__name', 0, 'Dr. João Pedro de Oliveira Vasconcellos Neto'],
    ['.team__meta', 0, 'Dermatologista e cirurgião dermatológico · <span class="reg">CRM-RJ&nbsp;52.987654-3</span> · <span class="reg">RQE&nbsp;23456</span> · <span class="reg">RQE&nbsp;34567</span>'],
    ['.team__name', 1, 'Jo'],
    ['.team__meta', 1, 'Esteticista'],
    ['.team__name', 2, 'Ana Luísa Nogueira da Fonseca'],
    ['.team__meta', 2, 'Enfermeira especialista em Dermatologia · <span class="reg">COREN-RJ&nbsp;123.456-ENF</span>'],
    ['.team__name', 3, 'Thaís'],
    ['.team__meta', 3, ''], // campo opcional vazio: recepcionista sem registro profissional
    // Depoimentos
    ['.quote p', 0, '“Cheguei com um diagnóstico errado de melasma, depois de dois anos usando ácidos que só irritavam a minha pele. Na primeira consulta, a Dra. Maria Eduarda pediu exames, mudou tudo e explicou o porquê de cada decisão. Hoje eu sei o que estou passando no rosto, e a mancha clareou sem nenhum procedimento agressivo.”'],
    ['.cite', 0, '<b>Maria Aparecida dos Santos Figueiredo</b>, 62 anos, professora aposentada da rede estadual'],
    ['.cite', 2, '<b>Lu</b>, 38 anos'],
    // Dúvidas
    ['.faq summary', 0, 'Já faço tratamento com outro dermatologista. Posso fazer só um procedimento pontual com vocês, sem passar pela avaliação completa?<span class="faq__icon" aria-hidden="true"></span>'],
    // Rodapé
    ['.footer address', 0, 'Avenida das Américas, 3.500, bloco 2, sala 1.217 — Edifício Le Monde Office, Barra da Tijuca<br>Rio de Janeiro – RJ, 22640-102<br><span class="footer__muted">Estacionamento rotativo no subsolo do edifício (pago)</span>'],
    ['.footer__col--wide p', 0, 'Telefone (21) 3333-4444<br>WhatsApp (21) 99999-8888<br>atendimento@bittencourtalbuquerquedermatologia.com.br'],
    ['.footer__legal p', 0, '<b>Responsável técnica</b><br>Dra. Maria Eduarda Cavalcanti de Albuquerque Bittencourt — Dermatologista · <span class="reg">CRM-RJ&nbsp;52.123456-7</span> · <span class="reg">RQE&nbsp;12345</span> · <span class="reg">RQE&nbsp;67890</span>'],
    ['.footer__bottom span', 0, '© 2026 Bittencourt Albuquerque — Dermatologia Clínica, Cirúrgica e Estética. Projeto fictício de portfólio.']
  ];

  function set(doc, rows) {
    rows.forEach(function (r) {
      var els = doc.querySelectorAll(r[0]);
      var list = r[1] === 'all' ? Array.prototype.slice.call(els) : [els[r[1]]];
      list.forEach(function (el) { if (el) el.innerHTML = r[2]; else console.warn('[break-ui] seletor não achado:', r[0], r[1]); });
    });
  }
  function keepFirst(doc, sel) {
    var els = doc.querySelectorAll(sel);
    for (var i = 1; i < els.length; i++) els[i].remove();
  }

  window.applyFixture = function (win, state) {
    var doc = win.document;
    if (state === 'worst' || state === 'nome') {
      set(doc, WORST);
      doc.querySelector('meta[property="og:site_name"]').content = 'Bittencourt Albuquerque — Dermatologia Clínica, Cirúrgica e Estética';
    }
    if (state === 'one') {
      // Uma clínica pequena: uma médica, um tratamento, um depoimento
      keepFirst(doc, '.treatments li');
      keepFirst(doc, '.team li');
      doc.querySelectorAll('.testimonials figure').forEach(function (f, i) { if (i > 0) f.remove(); });
    }
    if (state === 'nome') {
      // A paciente com nome completo (63 caracteres; o campo aceita 80), sem pular etapas
      var btn = Array.prototype.find.call(doc.querySelectorAll('[data-open-sheet]'), function (b) { return b.offsetParent; });
      btn.click();
      setTimeout(function () {
        var form = doc.querySelector('#pre-agendamento form');
        form.querySelector('input[name="motivo"][value="uma avaliação geral da pele"]').click();
        form.querySelector('[data-next]').click();
        form.querySelector('input[name="periodo"][value="no sábado de manhã"]').click();
        form.querySelector('[data-next]').click();
        var nome = form.querySelector('#sheet-nome');
        nome.value = 'Maria Aparecida dos Santos Figueiredo de Albuquerque Cavalcanti';
        nome.dispatchEvent(new win.Event('input', { bubbles: true }));
        form.querySelector('[data-next]').click();
      }, 1000);
    }
  };
})();
