// Visão do K-AFORTUNADO: quem comanda câmeras e visual é o K-O.R; aqui só chama
// Uso neste foco: ler notas e recibos pela câmera
async function abrirCamera(video){
  const stream = await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'},audio:false});
  video.srcObject = stream; return stream;
}
