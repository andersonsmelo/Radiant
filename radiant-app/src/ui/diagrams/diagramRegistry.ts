import type { DiagramSpec } from './diagramTypes';
import { tuboRaiosX } from './specs/tubo-raios-x';
import { colimadorAbrindo } from './specs/colimador-abrindo';
import { tuboEmitindo } from './specs/tubo-emitindo';
import { feixeAtenuando } from './specs/feixe-atenuando';
import { radiacaoEspalhada } from './specs/radiacao-espalhada';
import { gradeAntidifusora } from './specs/grade-antidifusora';
import { focoEPenumbra } from './specs/foco-e-penumbra';
import { corteTomograficoGirando } from './specs/corte-tomografico-girando';
import { precessaoRm } from './specs/precessao-rm';
import { ecoUltrassom } from './specs/eco-ultrassom';
import { detectorConvertendo } from './specs/detector-convertendo';
import { compressaoMama } from './specs/compressao-mama';
import { salaComRiscos } from './specs/sala-com-riscos';
import { inversoDoQuadrado } from './specs/inverso-do-quadrado';
import { inversoDoQuadradoPassos } from './specs/inverso-do-quadrado-passos';
import { medianaEmFila } from './specs/mediana-em-fila';
import { aliasingEmFase } from './specs/aliasing-em-fase';
import { confirmacaoEmCircuito } from './specs/confirmacao-em-circuito';
import { blindagemCamadas } from './specs/blindagem-camadas';
import { decaimentoRadioativo } from './specs/decaimento-radioativo';
import { conferenciaDeIdentidade } from './specs/conferencia-de-identidade';
import { transferenciaMacaMesa } from './specs/transferencia-maca-mesa';
import { pontosDeContatoDaSala } from './specs/pontos-de-contato-da-sala';
import { itensDeEmergenciaDaSala } from './specs/itens-de-emergencia-da-sala';
import { circuitoDoGerador } from './specs/circuito-do-gerador';
import { retificacaoDeOnda } from './specs/retificacao-de-onda';
import { anodoGiratorio } from './specs/anodo-giratorio';
import { espectroDeRaiosX } from './specs/espectro-de-raios-x';
import { esqueletoAxialApendicular } from './specs/esqueleto-axial-apendicular';
import { ossoLongo } from './specs/osso-longo';
import { colunaRegioes } from './specs/coluna-regioes';
import { articulacaoSinovial } from './specs/articulacao-sinovial';
import { marcosDeSuperficie } from './specs/marcos-de-superficie';
import { respiracaoDiafragma } from './specs/respiracao-diafragma';
import { circulacaoDupla } from './specs/circulacao-dupla';
import { tratoDigestivo } from './specs/trato-digestivo';
import { sistemaUrinario } from './specs/sistema-urinario';
import { bexigaEUretra } from './specs/bexiga-e-uretra';
import { sistemaNervoso } from './specs/sistema-nervoso';
import { danoAoDna } from './specs/dano-ao-dna';
import { grandezasDeDose } from './specs/grandezas-de-dose';
import { dosimetroNoCorpo } from './specs/dosimetro-no-corpo';
import { produtoDoseArea } from './specs/produto-dose-area';
import { histogramaELut } from './specs/histograma-e-lut';
import { realceESuavizacao } from './specs/realce-e-suavizacao';
import { monitorEPadraoDeTeste } from './specs/monitor-e-padrao-de-teste';
import { fluxoRisPacs } from './specs/fluxo-ris-pacs';
import { compressaoDeImagem } from './specs/compressao-de-imagem';
import { radiografiaRoteiro } from './specs/radiografia-roteiro';
import { artefatosDeObjeto } from './specs/artefatos-de-objeto';
import { artefatosDoDetector } from './specs/artefatos-do-detector';
import { ossosDoPe } from './specs/ossos-do-pe';
import { joelhoFrenteEPerfil } from './specs/joelho-frente-e-perfil';
import { femurProximalEQuadril } from './specs/femur-proximal-e-quadril';
import { pelveDeFrente } from './specs/pelve-de-frente';
import { pelveDeFrenteRecorte } from './specs/pelve-de-frente-recorte';
import { vertebraTipica } from './specs/vertebra-tipica';
import { corteAbdomeSuperior } from './specs/corte-abdome-superior';
import { cortePelve } from './specs/corte-pelve';
import { cortePescoco } from './specs/corte-pescoco';
import { colunaSagitalEAxial } from './specs/coluna-sagital-e-axial';
import { contrasteNoCorpo } from './specs/contraste-no-corpo';
import { fluoroscopiaCadeia } from './specs/fluoroscopia-cadeia';
import { fluoroscopiaPulsada } from './specs/fluoroscopia-pulsada';
import { salaDeFluoroscopiaEspalhada } from './specs/sala-de-fluoroscopia-espalhada';
import { contencaoPediatrica } from './specs/contencao-pediatrica';
import { idosoApoiosERiscos } from './specs/idoso-apoios-e-riscos';
import { colimacaoPediatrica } from './specs/colimacao-pediatrica';
import { gestanteCampoEFeixe } from './specs/gestante-campo-e-feixe';
import { cranioDePerfilOssos } from './specs/cranio-de-perfil-ossos';
import { linhasDoCranio } from './specs/linhas-do-cranio';
import { seiosDaFace } from './specs/seios-da-face';
import { seiosDaFaceFrente } from './specs/seios-da-face-frente';
import { raioXMovelNoLeito } from './specs/raio-x-movel-no-leito';
import { traumaRaioHorizontal } from './specs/trauma-raio-horizontal';
import { cicloDeTestes } from './specs/ciclo-de-testes';
import { testeDeFeixe } from './specs/teste-de-feixe';
import { coincidenciaDeCampo } from './specs/coincidencia-de-campo';
import { nivelDeReferencia } from './specs/nivel-de-referencia';
import { cadeiaDeCustodia } from './specs/cadeia-de-custodia';
import { fluxoDePesquisa } from './specs/fluxo-de-pesquisa';
import { radiografiaDeObjeto } from './specs/radiografia-de-objeto';
import { radiografiaVeterinaria } from './specs/radiografia-veterinaria';
import { relaxacaoT1T2 } from './specs/relaxacao-t1-t2';
import { linhaDoTempoTrTe } from './specs/linha-do-tempo-tr-te';
import { ponderacoesNoEncefalo } from './specs/ponderacoes-no-encefalo';
import { supressaoDeGordura } from './specs/supressao-de-gordura';
import { artefatosDeRm } from './specs/artefatos-de-rm';
import { dxaDoisFeixes } from './specs/dxa-dois-feixes';
import { dxaRegioesDeInteresse } from './specs/dxa-regioes-de-interesse';
import { dxaPosicionamento } from './specs/dxa-posicionamento';
import { dxaInterferencias } from './specs/dxa-interferencias';
import { corpoInteiroComposicao } from './specs/corpo-inteiro-composicao';

export const DIAGRAMS: Record<string, DiagramSpec> = {
  [tuboRaiosX.id]: tuboRaiosX,
  [colimadorAbrindo.id]: colimadorAbrindo,
  [tuboEmitindo.id]: tuboEmitindo,
  [feixeAtenuando.id]: feixeAtenuando,
  [radiacaoEspalhada.id]: radiacaoEspalhada,
  [gradeAntidifusora.id]: gradeAntidifusora,
  [focoEPenumbra.id]: focoEPenumbra,
  [corteTomograficoGirando.id]: corteTomograficoGirando,
  [precessaoRm.id]: precessaoRm,
  [ecoUltrassom.id]: ecoUltrassom,
  [detectorConvertendo.id]: detectorConvertendo,
  [compressaoMama.id]: compressaoMama,
  [salaComRiscos.id]: salaComRiscos,
  [inversoDoQuadrado.id]: inversoDoQuadrado,
  [inversoDoQuadradoPassos.id]: inversoDoQuadradoPassos,
  [medianaEmFila.id]: medianaEmFila,
  [aliasingEmFase.id]: aliasingEmFase,
  [confirmacaoEmCircuito.id]: confirmacaoEmCircuito,
  [blindagemCamadas.id]: blindagemCamadas,
  [decaimentoRadioativo.id]: decaimentoRadioativo,
  [conferenciaDeIdentidade.id]: conferenciaDeIdentidade,
  [transferenciaMacaMesa.id]: transferenciaMacaMesa,
  [pontosDeContatoDaSala.id]: pontosDeContatoDaSala,
  [itensDeEmergenciaDaSala.id]: itensDeEmergenciaDaSala,
  [circuitoDoGerador.id]: circuitoDoGerador,
  [retificacaoDeOnda.id]: retificacaoDeOnda,
  [anodoGiratorio.id]: anodoGiratorio,
  [espectroDeRaiosX.id]: espectroDeRaiosX,
  [esqueletoAxialApendicular.id]: esqueletoAxialApendicular,
  [ossoLongo.id]: ossoLongo,
  [colunaRegioes.id]: colunaRegioes,
  [articulacaoSinovial.id]: articulacaoSinovial,
  [marcosDeSuperficie.id]: marcosDeSuperficie,
  [respiracaoDiafragma.id]: respiracaoDiafragma,
  [circulacaoDupla.id]: circulacaoDupla,
  [tratoDigestivo.id]: tratoDigestivo,
  [sistemaUrinario.id]: sistemaUrinario,
  [bexigaEUretra.id]: bexigaEUretra,
  [sistemaNervoso.id]: sistemaNervoso,
  [danoAoDna.id]: danoAoDna,
  [grandezasDeDose.id]: grandezasDeDose,
  [dosimetroNoCorpo.id]: dosimetroNoCorpo,
  [produtoDoseArea.id]: produtoDoseArea,
  [histogramaELut.id]: histogramaELut,
  [realceESuavizacao.id]: realceESuavizacao,
  [monitorEPadraoDeTeste.id]: monitorEPadraoDeTeste,
  [fluxoRisPacs.id]: fluxoRisPacs,
  [compressaoDeImagem.id]: compressaoDeImagem,
  [radiografiaRoteiro.id]: radiografiaRoteiro,
  [artefatosDeObjeto.id]: artefatosDeObjeto,
  [artefatosDoDetector.id]: artefatosDoDetector,
  [ossosDoPe.id]: ossosDoPe,
  [joelhoFrenteEPerfil.id]: joelhoFrenteEPerfil,
  [femurProximalEQuadril.id]: femurProximalEQuadril,
  [pelveDeFrente.id]: pelveDeFrente,
  [pelveDeFrenteRecorte.id]: pelveDeFrenteRecorte,
  [vertebraTipica.id]: vertebraTipica,
  [corteAbdomeSuperior.id]: corteAbdomeSuperior,
  [cortePelve.id]: cortePelve,
  [cortePescoco.id]: cortePescoco,
  [colunaSagitalEAxial.id]: colunaSagitalEAxial,
  [contrasteNoCorpo.id]: contrasteNoCorpo,
  [fluoroscopiaCadeia.id]: fluoroscopiaCadeia,
  [fluoroscopiaPulsada.id]: fluoroscopiaPulsada,
  [salaDeFluoroscopiaEspalhada.id]: salaDeFluoroscopiaEspalhada,
  [contencaoPediatrica.id]: contencaoPediatrica,
  [idosoApoiosERiscos.id]: idosoApoiosERiscos,
  [colimacaoPediatrica.id]: colimacaoPediatrica,
  [gestanteCampoEFeixe.id]: gestanteCampoEFeixe,
  [cranioDePerfilOssos.id]: cranioDePerfilOssos,
  [linhasDoCranio.id]: linhasDoCranio,
  [seiosDaFace.id]: seiosDaFace,
  [seiosDaFaceFrente.id]: seiosDaFaceFrente,
  [raioXMovelNoLeito.id]: raioXMovelNoLeito,
  [traumaRaioHorizontal.id]: traumaRaioHorizontal,
  [cicloDeTestes.id]: cicloDeTestes,
  [testeDeFeixe.id]: testeDeFeixe,
  [coincidenciaDeCampo.id]: coincidenciaDeCampo,
  [nivelDeReferencia.id]: nivelDeReferencia,
  [cadeiaDeCustodia.id]: cadeiaDeCustodia,
  [fluxoDePesquisa.id]: fluxoDePesquisa,
  [radiografiaDeObjeto.id]: radiografiaDeObjeto,
  [radiografiaVeterinaria.id]: radiografiaVeterinaria,
  [relaxacaoT1T2.id]: relaxacaoT1T2,
  [linhaDoTempoTrTe.id]: linhaDoTempoTrTe,
  [ponderacoesNoEncefalo.id]: ponderacoesNoEncefalo,
  [supressaoDeGordura.id]: supressaoDeGordura,
  [artefatosDeRm.id]: artefatosDeRm,
  [dxaDoisFeixes.id]: dxaDoisFeixes,
  [dxaRegioesDeInteresse.id]: dxaRegioesDeInteresse,
  [dxaPosicionamento.id]: dxaPosicionamento,
  [dxaInterferencias.id]: dxaInterferencias,
  [corpoInteiroComposicao.id]: corpoInteiroComposicao,
};

export const DIAGRAM_IDS: readonly string[] = Object.keys(DIAGRAMS);

const PREFIX = 'diagram:';

/** O valor de `imageRef` de uma figura que é diagrama. */
export function diagramRef(id: string): string {
  return `${PREFIX}${id}`;
}

export function parseDiagramRef(ref: string): string | null {
  return ref.startsWith(PREFIX) && ref.length > PREFIX.length ? ref.slice(PREFIX.length) : null;
}
