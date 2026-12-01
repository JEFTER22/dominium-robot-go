const lessons = [
  [/\b(robo|robos|robotica)\b/, 'Um robô é uma máquina programada para realizar tarefas. Ele pode usar sensores para perceber o ambiente, um programa para decidir e motores para se mover. Um aspirador robô, por exemplo, usa sensores para evitar obstáculos!'],
  [/ceu.*azul/, 'A luz do Sol parece branca, mas mistura várias cores. O ar espalha mais a luz azul do que a vermelha. Esse azul chega aos nossos olhos de muitas direções e dá cor ao céu!'],
  [/\b(sol|estrela|estrelas)\b/, 'O Sol é a estrela mais próxima da Terra. Ele produz luz e calor por fusão nuclear em seu interior. Essa energia ajuda as plantas a crescer e torna possível a vida como conhecemos. Nunca olhe diretamente para o Sol.'],
  [/\b(lua|luas)\b/, 'A Lua é o satélite natural da Terra. Ela não produz luz própria: reflete a luz do Sol. Suas fases mudam porque vemos partes diferentes da metade iluminada enquanto ela gira ao redor da Terra.'],
  [/\b(planeta|planetas|sistema solar)\b/, 'Nosso Sistema Solar tem oito planetas: Mercúrio, Vênus, Terra, Marte, Júpiter, Saturno, Urano e Netuno. Eles orbitam o Sol. A Terra é o planeta onde vivemos!'],
  [/\b(fotossintese|planta|plantas)\b/, 'Na fotossíntese, plantas usam a energia da luz para transformar água e gás carbônico em açúcares. Nesse processo liberam oxigênio. Que tal observar uma planta ao longo da semana e desenhar suas mudanças?'],
  [/\b(agua|chuva|evaporacao)\b/, 'A água circula na natureza: evapora com o calor, condensa formando gotinhas nas nuvens e cai como chuva. Depois pode infiltrar no solo ou voltar aos rios. Esse é o ciclo da água!'],
  [/\b(reciclagem|reciclar|lixo|ambiente)\b/, 'Reciclar é transformar materiais usados em novos produtos. Separar papel, plástico, metal e vidro conforme a coleta da sua cidade ajuda. Antes de reciclar, tente reduzir o consumo e reutilizar!'],
  [/\b(algoritmo|programacao|programar|codigo)\b/, 'Um algoritmo é uma sequência de passos para resolver uma tarefa. Programar é escrever instruções que um computador pode executar. Experimente explicar como desenhar um quadrado: avançar e virar, repetindo quatro vezes!'],
  [/\b(sensor|sensores)\b/, 'Sensores ajudam máquinas a perceber o mundo. Um sensor de luz mede a luminosidade; um de distância detecta objetos próximos. Eles são como sentidos dos robôs, embora funcionem de maneiras diferentes dos nossos.'],
  [/\b(ia|inteligencia artificial)\b/, 'Inteligência artificial é uma área da computação que cria sistemas capazes de reconhecer padrões e gerar respostas. Ela aprende padrões em exemplos, pode cometer erros e não sabe tudo. Confira descobertas importantes com seu professor!'],
  [/\b(gravidade|gravitar)\b/, 'Gravidade é a atração entre corpos que têm massa. A Terra nos atrai e por isso voltamos ao chão depois de um pulo. Ela também mantém a Lua em órbita ao redor da Terra!'],
  [/\b(eletricidade|energia|eletrica)\b/, 'A eletricidade está relacionada às cargas elétricas. Em um circuito fechado, uma pilha pode fornecer energia para acender uma lâmpada. Faça experiências apenas com materiais escolares e supervisão; nunca mexa em tomadas.'],
  [/\b(dinossauro|dinossauros)\b/, 'Dinossauros surgiram há mais de 230 milhões de anos. Muitos desapareceram na extinção de cerca de 66 milhões de anos atrás, mas as aves atuais descendem de dinossauros. Fósseis ajudam cientistas a estudar essa história!'],
  [/\b(ola|oi|bom dia|boa tarde|boa noite|nome)\b/, 'Olá! Eu sou o Cremosinho, o robô da Dominium. Adoro explorar ciência, natureza e tecnologia com você. Pergunte sobre robôs, Lua, plantas ou programação!'],
  [/\b(obrigad|tchau|adeus)/, 'Foi muito bom descobrir coisas com você! Continue curioso e compartilhe o que aprendeu com sua turma. Até a próxima aventura!']
];
export function normalize(text) { return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
export function localAnswer(question) {
  const q = normalize(question);
  const sum = q.match(/^\s*(?:quanto (?:e|da)\s*)?(\d{1,5})\s*([+x*÷/−-])\s*(\d{1,5})\s*[?=]?\s*$/);
  if (sum) { const a=Number(sum[1]),b=Number(sum[3]); const op=sum[2]; if ((op==='/'||op==='÷')&&b===0) return 'Não podemos dividir por zero. Vamos experimentar outro número?'; const value=op==='+'?a+b:op==='-'||op==='−'?a-b:op==='x'||op==='*'?a*b:a/b; return `${a} ${op} ${b} = ${Number(value.toFixed(6)).toLocaleString('pt-BR')}. Que tal conferir usando desenhos ou objetos?`; }
  return lessons.find(([pattern])=>pattern.test(q))?.[1] || 'Essa pergunta ainda não está no meu modo educativo. Posso explicar robótica, espaço, água, plantas, reciclagem e programação. Para perguntas abertas, seu professor pode ativar a IA local em um aparelho compatível. Vamos investigar juntos?';
}
export function needsAdult(question) { return /\b(sexo|suicid|matar|arma|porn|machucar|remedio|doenca|endereco|telefone|senha|cpf|explosivo)/.test(normalize(question)); }
