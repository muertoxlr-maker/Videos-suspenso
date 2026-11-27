import { Composition } from "remotion";
import { Plantilla } from "./Plantilla";
import { AlexShort } from "./videos/alejandro/Alex";
import { TOTAL, FPS } from "./videos/alejandro/story";
import { PruebaPasillo, PRUEBA_CUADROS } from "./videos/prueba_pasillo/Prueba";
import { TurnoDeLas3, TURNO_CUADROS } from "./videos/turno3/Turno";
import { UltimoVagon, UltimoVagonPortada, VAGON_CUADROS } from "./videos/ultimo_vagon/Vagon";
import { FERIA_CUADROS, Feria, FeriaPortada } from "./videos/feria/Feria";
import { TAQUERIA_CUADROS, Taqueria, TaqueriaPortada } from "./videos/taqueria/Taqueria";
import { VELORIO_CUADROS, Velorio, VelorioPortada } from "./videos/velorio/Velorio";
import { CAMION_CUADROS, Camion, CamionPortada } from "./videos/camion/Camion";
import { NINERA_CUADROS, Ninera, NineraPortada } from "./videos/ninera/Ninera";
import { ELEVADOR_CUADROS, Elevador, ElevadorPortada } from "./videos/elevador/Elevador";
import { AMBULANCIA_CUADROS, Ambulancia, AmbulanciaPortada } from "./videos/ambulancia/Ambulancia";
import { TREN_CUADROS, Tren, TrenPortada } from "./videos/tren/Tren";
import { AUTOBUS_CUADROS, Autobus, AutobusPortada } from "./videos/autobus/Autobus";
import { FARO_CUADROS, Faro, FaroPortada } from "./videos/faro/Faro";
import { HINTER_CUADROS, Hinterkaifeck, HinterkaifeckPortada } from "./videos/hinterkaifeck/Hinterkaifeck";
import { MARY_CUADROS, MaryCeleste } from "./videos/maryceleste/MaryCeleste";
import { HojaMovimiento, HojaPersonajes } from "./videos/hoja/HojaPersonajes";
import { PRUEBA_CJ_CUADROS, PruebaCJ } from "./videos/nacieras/PruebaCJ";
import { DETALLE_CUADROS, PruebaDetalle } from "./videos/nacieras/PruebaDetalle";
import { CJ2_CUADROS, PruebaCJ2 } from "./videos/nacieras/PruebaCJ2";
import { P2S_CUADROS, Prueba2s } from "./videos/nacieras/Prueba2s";
import { NapoleonShort, NAP_FPS, NAP_TOTAL } from "./videos/napoleon/Napoleon";
import { EmusShort, EMUS_FPS, EMUS_TOTAL } from "./videos/emus/Emus";
import { CJVida, CJV_FPS, CJV_TOTAL } from "./videos/cjvida/CJVida";
import { GASO_CUADROS, Gasolinera, GasolineraPortada } from "./videos/gasolinera/Gasolinera";

// Registra cada short aquí, con su propio id (ver tutorial-caricatura/plantillas/alejandro/Root_ejemplo.tsx).
export const Raiz: React.FC = () => (
  <>
    {/* Ejemplo del tutorial de Crea con LuisPa: Alejandro Magno en Gaugamela (9.8 s) */}
    <Composition id="Alejandro" component={AlexShort} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
    {/* Historia 2: «Último vagón» (77.6 s) */}
    <Composition id="UltimoVagon" component={UltimoVagon} durationInFrames={VAGON_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="Gasolinera" component={Gasolinera} durationInFrames={GASO_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="GasolineraPortada" component={GasolineraPortada} durationInFrames={GASO_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="Feria" component={Feria} durationInFrames={FERIA_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="Taqueria" component={Taqueria} durationInFrames={TAQUERIA_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="TaqueriaPortada" component={TaqueriaPortada} durationInFrames={TAQUERIA_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="Velorio" component={Velorio} durationInFrames={VELORIO_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="VelorioPortada" component={VelorioPortada} durationInFrames={VELORIO_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="Camion" component={Camion} durationInFrames={CAMION_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="Ninera" component={Ninera} durationInFrames={NINERA_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="NineraPortada" component={NineraPortada} durationInFrames={NINERA_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="Elevador" component={Elevador} durationInFrames={ELEVADOR_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="Ambulancia" component={Ambulancia} durationInFrames={AMBULANCIA_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="Tren" component={Tren} durationInFrames={TREN_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="TrenPortada" component={TrenPortada} durationInFrames={TREN_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="Faro" component={Faro} durationInFrames={FARO_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="FaroPortada" component={FaroPortada} durationInFrames={FARO_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="Hinterkaifeck" component={Hinterkaifeck} durationInFrames={HINTER_CUADROS} fps={30} width={1080} height={1920} />
    {/* Serie «Si nacieras como…»: prueba de animación 2D (CJ), 21 s sin voz */}
    <Composition id="NacierasPruebaCJ" component={PruebaCJ} durationInFrames={PRUEBA_CJ_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="NacierasDetalle" component={PruebaDetalle} durationInFrames={DETALLE_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="NacierasCJ2" component={PruebaCJ2} durationInFrames={CJ2_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="NacierasPrueba2s" component={Prueba2s} durationInFrames={P2S_CUADROS} fps={30} width={1920} height={1080} />
    {/* Ejemplo del kit de Crea con LuisPa (caricatura 3D): Napoleón y los conejos */}
    <Composition id="Napoleon" component={NapoleonShort} durationInFrames={NAP_TOTAL} fps={NAP_FPS} width={1080} height={1920} />
    <Composition id="Emus" component={EmusShort} durationInFrames={EMUS_TOTAL} fps={EMUS_FPS} width={1080} height={1920} />
    <Composition id="CJVida" component={CJVida} durationInFrames={CJV_TOTAL} fps={CJV_FPS} width={1080} height={1920} />
    <Composition id="MaryCeleste" component={MaryCeleste} durationInFrames={MARY_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="HinterkaifeckPortada" component={HinterkaifeckPortada} durationInFrames={HINTER_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="Autobus" component={Autobus} durationInFrames={AUTOBUS_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="AutobusPortada" component={AutobusPortada} durationInFrames={AUTOBUS_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="AmbulanciaPortada" component={AmbulanciaPortada} durationInFrames={AMBULANCIA_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="ElevadorPortada" component={ElevadorPortada} durationInFrames={ELEVADOR_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="CamionPortada" component={CamionPortada} durationInFrames={CAMION_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="FeriaPortada" component={FeriaPortada} durationInFrames={FERIA_CUADROS} fps={30} width={1080} height={1920} />
    <Composition id="HojaMovimiento" component={HojaMovimiento} durationInFrames={150} fps={30} width={1080} height={600} />
    <Composition id="HojaPersonajes" component={HojaPersonajes} durationInFrames={1} fps={30} width={1080} height={1080} />
    <Composition id="UltimoVagonPortada" component={UltimoVagonPortada} durationInFrames={VAGON_CUADROS} fps={30} width={1080} height={1920} />
    {/* Historia 1: «El turno de las 3:00» (75.7 s) */}
    <Composition id="TurnoDeLas3" component={TurnoDeLas3} durationInFrames={TURNO_CUADROS} fps={30} width={1080} height={1920} />
    {/* Prueba de estilo de suspenso (GUIA_DE_ESTILO_SUSPENSO.md): 3 s, sin voz */}
    <Composition id="PruebaPasillo" component={PruebaPasillo} durationInFrames={PRUEBA_CUADROS} fps={30} width={1080} height={1920} />
    {/* Primera prueba propia: pasillo 3D con personaje plano */}
    <Composition id="Plantilla" component={Plantilla} durationInFrames={150} fps={30} width={1080} height={1920} />
  </>
);
