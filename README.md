# Dominium Robot GO 3D

Experiência educativa gratuita com o robô **Cremosinho**, vestido com camisa do Colégio Pitágoras Dominium, sem conta para alunos e sem API paga. Versão recriada; os arquivos da versão original não estavam disponíveis.

## Tablets e fotos

Agora são três personagens selecionáveis: **Cremosinho**, **Estrelinha** (astronauta azul com capacete e mochila) e **Faísca** (robô laranja com duas antenas). Os três usam a marca da escola e compartilham poses e expressões.

## Vídeos com os robôs

Ao ligar a câmera, os menus e os textos são recolhidos automaticamente. A tela mostra o robô sobre a câmera e uma barra inferior com foto, vídeo e uma engrenagem pequena. A engrenagem abre os ajustes de personagem, movimento, expressão, som e pose; **Pronto** recolhe tudo novamente. **Fechar câmera** e **Trocar câmera** ficam dentro dos ajustes. A gravação também recolhe o painel automaticamente.

Abra **Fotos e vídeos com os robôs**. Escolha o personagem e o movimento: dançar, acenar, pular, girar, comemorar, bater palmas ou balançar. **Repetir movimento** mantém a animação; **Pose parada** interrompe. Arrastar para ajustar uma pose também interrompe o movimento automático.

**Gravar vídeo** registra a imagem da câmera e o robô juntos, sem os controles, por até 60 segundos ou cerca de 30 MB. **Parar e salvar** encerra e abre uma prévia. O formato é detectado no navegador: MP4 quando suportado, senão WebM. Não há conversão nem API paga. A opção **Som do ambiente (microfone)** pede permissão e registra o microfone; o padrão é sem áudio, e a voz sintetizada do robô não é mixada diretamente. Mantenha a orientação do tablet durante a gravação; mudar a orientação ou deixar a página interrompe e finaliza o clipe. No iPad, o compartilhamento nativo pode oferecer salvar em Arquivos ou Fotos. O site não envia vídeos a servidores. Se o navegador não oferecer MediaRecorder/captureStream, use a gravação de tela do aparelho.

## Poses para fotos

Arraste o corpo com um dedo para mover o Cremosinho horizontal e verticalmente pela câmera. Arraste diretamente um braço para levantá-lo ou trazê-lo à frente; cada braço mantém sua pose. No modo de foto, **Mover** é a opção inicial; **Girar** permite arrastar para girar e inclinar. Os botões **Braço esq.** e **Braço dir.** também permitem ajustar o braço escolhido arrastando em qualquer lugar da área da câmera. A pinça com dois dedos muda o tamanho, com limites. Um toque curto no corpo faz pular; no rosto alterna a expressão. As expressões **Feliz**, **Piscadinha**, **Surpreso** e **Carinho** também têm botões. Os ajustes finos incluem posição horizontal, vertical e tamanho; **Recomeçar pose** recupera a pose de abraço. Posição, braços e expressão permanecem na foto gerada.

Em **Foto com Cremosinho**, a câmera ocupa a tela. Ajuste posição e tamanho e peça a um colega para enquadrar o aluno fazendo a pose do abraço. **Tirar foto** monta uma imagem com a câmera e o robô, sem os controles; **Salvar foto** baixa um PNG neste aparelho. Não há envio da foto a um servidor. A montagem é uma sobreposição: o robô fica na frente da imagem e não detecta automaticamente braços ou pessoas. **Trocar câmera** solicita a câmera frontal ou traseira quando disponível.

## Usar

Abra o site HTTPS diretamente no navegador do celular, fora de iframe e de prévias de aplicativos. Toque em **Abrir câmera** e permita o acesso. Cremosinho aparece sobre o vídeo; esse modo é uma sobreposição 3D, sem rastreamento do chão. Arraste para girar, ajuste o tamanho, toque para pular ou use os movimentos.

Nos aparelhos com WebXR immersive-ar e hit-test, **Colocar no ambiente · AR** oferece posicionamento no espaço: mova o celular até surgir um círculo e toque para colocar o robô. Toque novamente para pular. Use o botão do navegador para sair da sessão AR. A interface de conversa é usada fora dessa sessão imersiva. No iPhone, use a sobreposição da câmera quando WebXR não estiver disponível.

## Perguntas e IA

O modo inicial é uma base de respostas educativas, **não IA generativa**. Inclui temas escolares e operações aritméticas simples. Não simula respostas universais.

A opção **Ativar IA gratuita no aparelho** baixa Qwen2.5-0.5B via WebLLM e requer WebGPU, memória e espaço suficientes. Pode baixar centenas de MB e não funciona em todos os celulares. Não há cobrança por API, mas dados móveis podem ter custo. O processamento das perguntas é local. O modelo é pequeno, pode errar e deve ser usado com acompanhamento do professor. Regras de linguagem e um filtro simples não garantem moderação completa.

A fala usa a síntese de voz do sistema. A entrada de voz depende do navegador e pode enviar áudio ao serviço de reconhecimento dele; prefira texto para evitar esse envio. O site não grava imagens, não publica conversas e não armazena histórico em servidor. Downloads de bibliotecas, fontes e modelos fazem requisições aos respectivos provedores. Não peça aos alunos que digitem dados pessoais.

## Publicar e executar

Site estático: `index.html`, `style.css`, `app.js`, `knowledge.js`. No GitHub Pages selecione **Deploy from a branch**, branch padrão, pasta `/ (root)`. Não precisa de build ou chaves. Para testar localmente, sirva esta pasta com um servidor HTTP em localhost; não abra como `file://`.

Dependências fixadas: Three.js 0.170.0 (MIT), WebLLM 0.2.80 (Apache-2.0), modelo Qwen2.5-0.5B-Instruct q4f32 (ver licença do provedor). Bibliotecas e modelo carregados de CDN; não há promessa de funcionamento totalmente offline.

Referências: https://webllm.mlc.ai/docs/user/get_started.html e https://threejs.org/docs/ .
