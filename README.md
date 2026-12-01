# Dominium Robot GO 3D

Experiência educativa gratuita, sem conta para alunos e sem API paga. Versão recriada; os arquivos da versão original não estavam disponíveis.

## Usar

Abra o site HTTPS diretamente no navegador do celular, fora de iframe e de prévias de aplicativos. Toque em **Abrir câmera** e permita o acesso. GO aparece sobre o vídeo; esse modo é uma sobreposição 3D, sem rastreamento do chão. Arraste para girar, ajuste o tamanho, toque para pular ou use os movimentos.

Nos aparelhos com WebXR immersive-ar e hit-test, **Colocar no ambiente · AR** oferece posicionamento no espaço: mova o celular até surgir um círculo e toque para colocar o robô. Toque novamente para pular. Use o botão do navegador para sair da sessão AR. A interface de conversa é usada fora dessa sessão imersiva. No iPhone, use a sobreposição da câmera quando WebXR não estiver disponível.

## Perguntas e IA

O modo inicial é uma base de respostas educativas, **não IA generativa**. Inclui temas escolares e operações aritméticas simples. Não simula respostas universais.

A opção **Ativar IA gratuita no aparelho** baixa Qwen2.5-0.5B via WebLLM e requer WebGPU, memória e espaço suficientes. Pode baixar centenas de MB e não funciona em todos os celulares. Não há cobrança por API, mas dados móveis podem ter custo. O processamento das perguntas é local. O modelo é pequeno, pode errar e deve ser usado com acompanhamento do professor. Regras de linguagem e um filtro simples não garantem moderação completa.

A fala usa a síntese de voz do sistema. A entrada de voz depende do navegador e pode enviar áudio ao serviço de reconhecimento dele; prefira texto para evitar esse envio. O site não grava imagens, não publica conversas e não armazena histórico em servidor. Downloads de bibliotecas, fontes e modelos fazem requisições aos respectivos provedores. Não peça aos alunos que digitem dados pessoais.

## Publicar e executar

Site estático: `index.html`, `style.css`, `app.js`, `knowledge.js`. No GitHub Pages selecione **Deploy from a branch**, branch padrão, pasta `/ (root)`. Não precisa de build ou chaves. Para testar localmente, sirva esta pasta com um servidor HTTP em localhost; não abra como `file://`.

Dependências fixadas: Three.js 0.170.0 (MIT), WebLLM 0.2.80 (Apache-2.0), modelo Qwen2.5-0.5B-Instruct q4f32 (ver licença do provedor). Bibliotecas e modelo carregados de CDN; não há promessa de funcionamento totalmente offline.

Referências: https://webllm.mlc.ai/docs/user/get_started.html e https://threejs.org/docs/ .
