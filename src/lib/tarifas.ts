export const CLINIC_SESSION_KEY = "tcd_clinic_session_v1";
export const TARIFAS_IPC_KEY = "tcd_tarifas_ipc_pct_v1";
export const TARIFAS_OVERRIDES_KEY = "tcd_tarifas_overrides_v1";

export function applyPriceDelta(priceStr: string, pct: number): string {
  if (!pct || Number.isNaN(pct)) return priceStr;
  const normalized = priceStr.replace(/\./g, "").replace(",", ".").replace(/[^\d.-]/g, "");
  const num = parseFloat(normalized);
  if (Number.isNaN(num)) return priceStr;
  const updated = num * (1 + pct / 100);
  return updated.toFixed(2).replace(".", ",");
}

export interface TarifaItem {
  name: string;
  price: string;
}

export interface TarifaGroup {
  subcategory: string;
  items: TarifaItem[];
}

export interface TarifaCategory {
  category: string;
  groups: TarifaGroup[];
}

export const TCD_TARIFAS: TarifaCategory[] = [
  {
    "category": "Aparatología fija",
    "groups": [
      {
        "subcategory": "Retención / Anclaje",
        "items": [
          {
            "name": "3×3 Arco lingual soldado a bandas",
            "price": "45,62"
          },
          {
            "name": "3×3 Arco lingual soldado con llave de transferencia",
            "price": "54,93"
          },
          {
            "name": "3X3 “ Arco lingual \"festoneado\"",
            "price": "47,69"
          },
          {
            "name": "3X3 “ Arco lingual \"twist\"",
            "price": "45,62"
          },
          {
            "name": "3X3 Arco lingual adhesión directa soldado a mallas",
            "price": "45,62"
          },
          {
            "name": "3x3 Arco Lingual sin soldar",
            "price": "25,39"
          },
          {
            "name": "4X4 Arco lingual",
            "price": "46,66"
          },
          {
            "name": "5X5 Arco lingual",
            "price": "47,69"
          },
          {
            "name": "6X6 Arco lingual soldado",
            "price": "50,81"
          },
          {
            "name": "7×7 Arco lingual",
            "price": "51,85"
          },
          {
            "name": "1x1 Arco lingual soldado",
            "price": "41,46"
          },
          {
            "name": "Arco lingual / palatino sinterizado",
            "price": "78,81"
          },
          {
            "name": "Arco lingual sinterizado hasta 8 pzas+posicionadores",
            "price": "78,81"
          },
          {
            "name": "Barra base palatina con guía para micro sobre 2 bandas sinterizadas",
            "price": "87,12"
          },
          {
            "name": "Barra base palatina o lingual 6X6",
            "price": "34,19"
          },
          {
            "name": "Barra Goshgarian",
            "price": "48,73"
          },
          {
            "name": "Barra Goshgarian de intrusión",
            "price": "55,96"
          },
          {
            "name": "Barra Goshgarian con guía para micro",
            "price": "64,27"
          },
          {
            "name": "Añadir Barra Transpalatina a Férula",
            "price": "26,42"
          },
          {
            "name": "Botón de Nance",
            "price": "55,96"
          },
          {
            "name": "Botón de Nance modificado",
            "price": "59,08"
          },
          {
            "name": "EZ bond",
            "price": "45,62"
          },
          {
            "name": "Mant.de espacio + banda",
            "price": "44,66"
          },
          {
            "name": "Mantenedor de espacio",
            "price": "37,39"
          },
          {
            "name": "Mantenedor de espacio sinterizado",
            "price": "58,04"
          },
          {
            "name": "Mantenedor de espacio propiocetptivo + banda",
            "price": "53,89"
          },
          {
            "name": "Mantenedor de espacio + Corona",
            "price": "48,73"
          },
          {
            "name": "Mantenedor de Espacio+Banda sobre modelo impreso",
            "price": "46,66"
          },
          {
            "name": "Nance-Goshgarian",
            "price": "73,62"
          },
          {
            "name": "Retenedor Krause 3X3 (hasta 6 piezas)",
            "price": "68,43"
          },
          {
            "name": "Retenedor Zachrisson",
            "price": "31,08"
          },
          {
            "name": "Rick-a-Nator",
            "price": "57,00"
          },
          {
            "name": "Arco Lingual Sinterizado hasta 8 piezas con bandas",
            "price": "96,47"
          },
          {
            "name": "Arco lingual con bandas sinterizadas",
            "price": "79,85"
          },
          {
            "name": "Groper 4 piezas",
            "price": "122,39"
          },
          {
            "name": "T-Bow",
            "price": "101,66"
          }
        ]
      },
      {
        "subcategory": "Hábitos",
        "items": [
          {
            "name": "Reja para dedo soldada a bandas",
            "price": "72,58"
          },
          {
            "name": "Reja lingual soldada a bandas",
            "price": "72,58"
          },
          {
            "name": "Reeducador lingual + reja soldada a bandas",
            "price": "94,39"
          },
          {
            "name": "ELN Elevad.lingual nocturno",
            "price": "149,39"
          },
          {
            "name": "Bolilla reeducadora lingual",
            "price": "21,23"
          },
          {
            "name": "Reeducador lingual con bolilla",
            "price": "69,46"
          }
        ]
      },
      {
        "subcategory": "Movimiento sagital",
        "items": [
          {
            "name": "Arco doble para mascara facial",
            "price": "89,20"
          },
          {
            "name": "Arco doble para tracción post-ant/máscara Delaire",
            "price": "109,93"
          },
          {
            "name": "Distal-jet apoyos oclusales",
            "price": "175,31"
          },
          {
            "name": "Distal-jet inferior",
            "price": "100,62"
          },
          {
            "name": "Distal-jet rejas premolares",
            "price": "131,74"
          },
          {
            "name": "Distal-jet soldado a bandas premolares",
            "price": "120,31"
          },
          {
            "name": "Distalizador Champagne NI-TI",
            "price": "181,55"
          },
          {
            "name": "Distalizador Fast Back Unilateral",
            "price": "163,89"
          },
          {
            "name": "Distalizador Fast-Back",
            "price": "185,70"
          },
          {
            "name": "Distalizador First-class bilateral",
            "price": "185,70"
          },
          {
            "name": "Distalizador First-class unilateral",
            "price": "167,01"
          },
          {
            "name": "Distalizador Veltri",
            "price": "102,70"
          },
          {
            "name": "Distractor Óseo Mandibular 2 Tornillos",
            "price": "237,59"
          },
          {
            "name": "Jasper –Jumper modif",
            "price": "141,08"
          },
          {
            "name": "Lip Bumper",
            "price": "59,08"
          },
          {
            "name": "Mesializador de molares con resortes sobre implantes",
            "price": "207,47"
          },
          {
            "name": "Mesialjet Unilateral",
            "price": "146,27"
          },
          {
            "name": "Paralabios con frente acrílico",
            "price": "49,77"
          },
          {
            "name": "Paralabios con tubo de teflón",
            "price": "46,66"
          },
          {
            "name": "Péndulo de Hilguers",
            "price": "78,81"
          },
          {
            "name": "Péndulo de Hilguers 2 brazos",
            "price": "92,31"
          },
          {
            "name": "Pendulum Pendex de Hilguers",
            "price": "122,39"
          },
          {
            "name": "Recup.de espacios + loop",
            "price": "51,85"
          },
          {
            "name": "Mesializador Distalizador",
            "price": "421,32"
          },
          {
            "name": "Mesial Slider con guía para micros sinterizado",
            "price": "190,89"
          },
          {
            "name": "Distalizador Keles",
            "price": "190,89"
          }
        ]
      },
      {
        "subcategory": "Movimiento transversal",
        "items": [
          {
            "name": "Bi Hélix",
            "price": "54,93"
          },
          {
            "name": "Quad Hélix con brazos laterales",
            "price": "61,16"
          },
          {
            "name": "Quad Hélix con brazos anteriores",
            "price": "64,27"
          },
          {
            "name": "Quad Hélix de contracción",
            "price": "61,16"
          },
          {
            "name": "Expansor en W Fijo",
            "price": "51,85"
          },
          {
            "name": "Expansor en W Fijo/removible",
            "price": "55,96"
          },
          {
            "name": "Expansor Rápido Hyrax Embandado (sobre 2 ó 4 bandas)",
            "price": "117,20"
          },
          {
            "name": "Expansor rápido Hyrax Cementado",
            "price": "134,85"
          },
          {
            "name": "RPE Tornillo ligero",
            "price": "137,97"
          },
          {
            "name": "RPE bonded/ Tornillo ligero",
            "price": "145,24"
          },
          {
            "name": "Haas",
            "price": "131,74"
          },
          {
            "name": "Medio Haas",
            "price": "117,20"
          },
          {
            "name": "Hass bonded",
            "price": "150,43"
          },
          {
            "name": "Espansor rápido Mc Namara",
            "price": "135,89"
          },
          {
            "name": "Expansor rápido en abanico",
            "price": "135,89"
          },
          {
            "name": "Bio Twin-Block",
            "price": "226,16"
          },
          {
            "name": "Expansor transversal fijo inferior",
            "price": "101,66"
          },
          {
            "name": "Expansor de Nitanium",
            "price": "125,50"
          },
          {
            "name": "Disyuntor Hilguers",
            "price": "118,39"
          },
          {
            "name": "Disyuntor Hyrax ganchos mascara de Delaire",
            "price": "161,81"
          },
          {
            "name": "Disyuntor Hyrax (4 Bandas molares y premolares)",
            "price": "127,58"
          },
          {
            "name": "Disyuntor Hyrax (2 Bandas molares)",
            "price": "127,58"
          },
          {
            "name": "Expansor rápido Hyrax embandado con planos desmontables",
            "price": "206,43"
          },
          {
            "name": "Disyuntor 5 ó 6 bandas sinterizadas 3D",
            "price": "171,16"
          },
          {
            "name": "Disyuntor2 ó 4 Bandas sinterizadas 3D",
            "price": "155,58"
          },
          {
            "name": "Expansor Inferior 2 Bandas sinterizadas",
            "price": "134,85"
          },
          {
            "name": "Disyuntor en abanico 4 Bandas Sinterizadas 3D",
            "price": "174,28"
          },
          {
            "name": "Disyuntor en Abanico 6 Bandas Sinterizadas 3D",
            "price": "189,85"
          },
          {
            "name": "Expansor Inferior 6 Bandas sinterizadas",
            "price": "171,16"
          },
          {
            "name": "Expansor Inferior 4 Bandas Sinterizadas",
            "price": "155,58"
          },
          {
            "name": "Marpe Híbrido sobre 2 ó 4 micros",
            "price": "108,89"
          },
          {
            "name": "Marpe Power screw sobre 2 micros",
            "price": "202,32"
          },
          {
            "name": "Marpe Power-screw sobre 4 micros",
            "price": "202,32"
          },
          {
            "name": "Marpe sobre 2 micros con ganchos o tubos y bandas sinterizadas con plancha posicionadora",
            "price": "228,24"
          },
          {
            "name": "Marpe sobre 2 micros con ganchos o tubos y bandas chapa con plancha posicionadora",
            "price": "202,32"
          },
          {
            "name": "Marpe sobre 2 micros con ganchos o tubos y bandas chapa con plancha posicion. si envían bandas.",
            "price": "194,01"
          },
          {
            "name": "Marpe sobre 2 micros con ganchos o tubos y bandas sinterizadas",
            "price": "168,24"
          },
          {
            "name": "Marpe sobre 2 micros con ganchos o tubos y bandas chapa",
            "price": "149,39"
          },
          {
            "name": "Marpe sobre 2 micros con ganchos o tubos y bandas chapa si envían bandas.",
            "price": "141,08"
          },
          {
            "name": "Marpe Híbrido sobre 2 ó 4 micros con plancha posicionadora.",
            "price": "145,24"
          },
          {
            "name": "Marpe sobre 2 ó 4 micros con estructura sinterizada y guías",
            "price": "204,39"
          },
          {
            "name": "Marpe sinterizado con guías sobre 2ó 4 micros sin bandas con tornillo power screw y férula de colocación",
            "price": "370,48"
          },
          {
            "name": "Marpe sinterizado con guías sobre 2 ó 4 micros con brazos y bandas sinterizadas + tornillo Power Screw",
            "price": "375,67"
          },
          {
            "name": "Marpe sinterizado con guías sobre 2 ó 4 micros sin bandas y férula de colocación",
            "price": "263"
          },
          {
            "name": "Marpe sinterizado con guías sobre 2 ó 4 micros con brazos y bandas sinterizadas",
            "price": "268"
          },
          {
            "name": "Incremento Tornillo Especial Power Screw",
            "price": "93,47"
          },
          {
            "name": "Frog con guía sinterizada para micros",
            "price": "190,89"
          },
          {
            "name": "Disyuntor Acrílico 4 Micros",
            "price": "87,12"
          }
        ]
      },
      {
        "subcategory": "Aparatología fija/removible",
        "items": [
          {
            "name": "3D TW Arco lingual inferior",
            "price": "43,62"
          },
          {
            "name": "3D TW Quad Hélix",
            "price": "43,62"
          },
          {
            "name": "3D TW Barra Goshgarian",
            "price": "40,50"
          },
          {
            "name": "3D TW Arco bimétrico distalador",
            "price": "43,62"
          },
          {
            "name": "3D TW Arco base",
            "price": "32,19"
          },
          {
            "name": "3D TW Barra transpalatina multiacción",
            "price": "54,00"
          }
        ]
      },
      {
        "subcategory": "Ortodoncia Lingual",
        "items": [
          {
            "name": "Arco lingual personalizado Ni-Ti de canto TENSIC",
            "price": "35,23"
          },
          {
            "name": "Arco lingual personalizado TMA",
            "price": "23,81"
          },
          {
            "name": "Arco lingual personalizado acero",
            "price": "23,81"
          },
          {
            "name": "Arco lingual personalizado Ni-Ti",
            "price": "23,81"
          },
          {
            "name": "Arco lingual personalizado Ni-Ti (TENSIC)",
            "price": "35,23"
          },
          {
            "name": "Class set up 1 arcada",
            "price": "101,25"
          },
          {
            "name": "Class set up 2 arcadas",
            "price": "158,70"
          },
          {
            "name": "Diseño arcada sup o inf",
            "price": "55,96"
          },
          {
            "name": "Ni- Ti Special forming 0.12, 0.14, 0.16",
            "price": "19,93"
          },
          {
            "name": "Soldar bracket lingual a banda",
            "price": "41,46"
          },
          {
            "name": "Transfers Unitario Magic",
            "price": "16,04"
          },
          {
            "name": "1 Caso Brackets Magic 12 brackets+2 tubos linguales",
            "price": "385,28"
          },
          {
            "name": "Tubos Magic c/gancho",
            "price": "30,63"
          },
          {
            "name": "Tubos Magic c/cajetin",
            "price": "49,80"
          },
          {
            "name": "Bracket lingual supra lingual",
            "price": "17,57"
          },
          {
            "name": "Magic Bracket Lingual",
            "price": "29,36"
          },
          {
            "name": "Magic Tubo+Gancho",
            "price": "30,63"
          },
          {
            "name": "Juego 8 Brackets Ideal+ligaduras baja fricción",
            "price": "92,21"
          },
          {
            "name": "Plantilla de diseño arcos linguales",
            "price": "30,04"
          },
          {
            "name": "Juego Brackets 2D Forestadent",
            "price": "130"
          },
          {
            "name": "Cementado Indirecto Incisivos",
            "price": "29,00"
          },
          {
            "name": "Cementado Indirecto Caninos",
            "price": "29,00"
          },
          {
            "name": "Cementado Indirecto Premolares",
            "price": "20,19"
          },
          {
            "name": "Cementado Indirecto Molares",
            "price": "20,19"
          },
          {
            "name": "Cemento Indirecto Lingual de 11 a 15 p",
            "price": "14,78"
          },
          {
            "name": "Cementado Indirecto lingual de 15 a 21 p",
            "price": "12,57"
          },
          {
            "name": "Cementado Indirecto lingual de 21a 28 p",
            "price": "11,06"
          },
          {
            "name": "Cementado Indirecto Brackets Ideal-L hasta 8 pzas.",
            "price": "209,85"
          },
          {
            "name": "Cementado Indirecto Lingual 2D 1 Arcada",
            "price": "101,66"
          }
        ]
      },
      {
        "subcategory": "Cementado indirecto",
        "items": [
          {
            "name": "Cementado Indirecto Digital/Transfer impreso (1Arcada)",
            "price": "78,81"
          },
          {
            "name": "Cementado Indirecto Digital/Transfer impreso (2 Arcad)",
            "price": "105,93"
          },
          {
            "name": "Cementado indirecto Vestibular 1 pieza",
            "price": "10,85"
          },
          {
            "name": "Cementado Indirecto Vestibular 2 Arcadas",
            "price": "159,74"
          },
          {
            "name": "Cementado Indirecto Vestibular Arcada sup o inf.",
            "price": "87,12"
          }
        ]
      }
    ]
  },
  {
    "category": "Aparatología Removible",
    "groups": [
      {
        "subcategory": "Retención",
        "items": [
          {
            "name": "6x6 spring retainer",
            "price": "97,50"
          },
          {
            "name": "Mantenedor de espacio acrílico",
            "price": "87,12"
          },
          {
            "name": "Placa de Andrews",
            "price": "71,54"
          },
          {
            "name": "Placa de Hawley",
            "price": "57,04"
          },
          {
            "name": "Placa de Hawley con arco adaptado",
            "price": "82,96"
          },
          {
            "name": "Placa Hawley Sup o Inf. con Adams",
            "price": "71,54"
          },
          {
            "name": "Resorte retenedor 3×3",
            "price": "70,5"
          },
          {
            "name": "Resorte retenedor 3×3 con extensiones",
            "price": "81,93"
          },
          {
            "name": "Retenedor abierto invisible",
            "price": "71,54"
          },
          {
            "name": "Retenedor bimaxilar elasto-KFO",
            "price": "167,01"
          },
          {
            "name": "Retenedor Damon",
            "price": "117,2"
          },
          {
            "name": "Retenedor Morales Anti Tongue",
            "price": "102,7"
          },
          {
            "name": "Retenedor Osamu",
            "price": "70,5"
          },
          {
            "name": "Retenedor Ricketts",
            "price": "71,54"
          },
          {
            "name": "Retenedor Ricketts + Ansas caninas",
            "price": "71,54"
          },
          {
            "name": "Retenedor Transparente Inf.",
            "price": "40,42"
          },
          {
            "name": "Retenedor Transparente sup.",
            "price": "40,42"
          },
          {
            "name": "Retenedor Van der linden",
            "price": "69,46"
          },
          {
            "name": "Round Retainer",
            "price": "93,35"
          },
          {
            "name": "Wraparound",
            "price": "70,50"
          },
          {
            "name": "Retenedor impreso 3D",
            "price": "67,39"
          },
          {
            "name": "Placa de Arco Gótico",
            "price": "105,77"
          }
        ]
      },
      {
        "subcategory": "Activa",
        "items": [
          {
            "name": "ACCO",
            "price": "117,20"
          },
          {
            "name": "Auxiliar oclusal",
            "price": "68,43"
          },
          {
            "name": "Bertoni expansión tres sectores",
            "price": "116,16"
          },
          {
            "name": "Biosagital (inferior)",
            "price": "122,39"
          },
          {
            "name": "Cetlin",
            "price": "110,97"
          },
          {
            "name": "Hamilton",
            "price": "97,50"
          },
          {
            "name": "Jackson (inferior)",
            "price": "84"
          },
          {
            "name": "Nord",
            "price": "133,81"
          },
          {
            "name": "Orthoclonic Expansión Inferior",
            "price": "113,04"
          },
          {
            "name": "Placa de Expansión continua 2 resortes",
            "price": "89,2"
          },
          {
            "name": "Placa de Expansión en abanico",
            "price": "104,73"
          },
          {
            "name": "Placa de expansión en abanico + planos posteriores",
            "price": "126,54"
          },
          {
            "name": "Placa de Schwarz con Expansión Sup o Inf.",
            "price": "87,12"
          },
          {
            "name": "Placa Exp. Schwartz Sup de 1 tornillo con plano de sobreelev. bilateral",
            "price": "109,93"
          },
          {
            "name": "Placa de expansión de Schwartz Sup de 2 tornillos",
            "price": "92,31"
          },
          {
            "name": "Placa Exp. Schwartz Sup. de 2 tornillos con planos de sobreelev. bilateral",
            "price": "120,35"
          },
          {
            "name": "Progenie",
            "price": "100,62"
          },
          {
            "name": "Progenie Arco reforzado",
            "price": "108,89"
          },
          {
            "name": "Progenie con loops",
            "price": "108,89"
          },
          {
            "name": "Shamy",
            "price": "91,27"
          },
          {
            "name": "Retractor Mandibular Removible (RMR)",
            "price": "139,01"
          }
        ]
      }
    ]
  },
  {
    "category": "Funcional",
    "groups": [
      {
        "subcategory": "Jasper Jumper",
        "items": [
          {
            "name": "Modificado",
            "price": "137,08"
          }
        ]
      },
      {
        "subcategory": "Correctores Ortopédicos",
        "items": [
          {
            "name": "Corrector Ortopédico 1 (Abrir mordida)",
            "price": "165,97"
          },
          {
            "name": "Corrector Ortopédico 2 (Cerrar mordida)",
            "price": "180,51"
          },
          {
            "name": "Intrusor Facal",
            "price": "154,05"
          },
          {
            "name": "PUL (Propulsor Universal Ligero)",
            "price": "274,97"
          },
          {
            "name": "Willianson",
            "price": "174,28"
          }
        ]
      },
      {
        "subcategory": "Herbst",
        "items": [
          {
            "name": "Herbst con Hyrax",
            "price": "261,47"
          },
          {
            "name": "Herbst de biela oclusal (biela de Ivan Rico)",
            "price": "255,24"
          },
          {
            "name": "Herbst Soldado",
            "price": "202,32"
          },
          {
            "name": "Herbst Tipo Howe (bonding)",
            "price": "232,39"
          }
        ]
      },
      {
        "subcategory": "Activadores",
        "items": [
          {
            "name": "Activador Andressen-Haülp",
            "price": "147,31"
          },
          {
            "name": "Activador de paladar libre",
            "price": "148,35"
          },
          {
            "name": "Equiplano de Planas",
            "price": "162,85"
          },
          {
            "name": "Hamilton + Expansión",
            "price": "161,81"
          },
          {
            "name": "Activador Harvold-Woodside",
            "price": "147,31"
          },
          {
            "name": "Kinetor",
            "price": "187,78"
          },
          {
            "name": "Activador abierto elástico Klammt",
            "price": "149,39"
          },
          {
            "name": "LSU",
            "price": "149,39"
          },
          {
            "name": "Pl a pistas Planas Sup",
            "price": "96.47"
          },
          {
            "name": "Pl a pistas Planas Superior + Expansión",
            "price": "105,77"
          },
          {
            "name": "Pl pistas Planas Inferior + Expansión",
            "price": "114,08"
          },
          {
            "name": "Pl. a pistas planas compuestas",
            "price": "284,32"
          },
          {
            "name": "Pl pistas Planas Sup Clase III",
            "price": "106,81"
          },
          {
            "name": "Placa “C” funcional",
            "price": "140,47"
          },
          {
            "name": "Propulsor",
            "price": "145,24"
          },
          {
            "name": "Teuscher",
            "price": "157,66"
          },
          {
            "name": "Twin-Block (Standard)",
            "price": "180,51"
          },
          {
            "name": "Twin-Block (Fijo-Rem)",
            "price": "213,70"
          },
          {
            "name": "Twin-Block (un solo bloque)",
            "price": "88,16"
          }
        ]
      },
      {
        "subcategory": "Bionators",
        "items": [
          {
            "name": "Bionator americano",
            "price": "164,93"
          },
          {
            "name": "Bionator americano con plano anterior",
            "price": "162,01"
          },
          {
            "name": "Bionator California I",
            "price": "146,43"
          },
          {
            "name": "Bionator California II",
            "price": "146,43"
          },
          {
            "name": "Bionator de Clase III",
            "price": "146,43"
          },
          {
            "name": "Bionator Standard (Balters)",
            "price": "147,47"
          },
          {
            "name": "Finisher",
            "price": "208,51"
          }
        ]
      },
      {
        "subcategory": "Fränkels",
        "items": [
          {
            "name": "Fränkel I",
            "price": "242,78"
          },
          {
            "name": "Fränkel II",
            "price": "242,78"
          },
          {
            "name": "Fränkel III",
            "price": "242,78"
          },
          {
            "name": "Fränkels IV",
            "price": "242,78"
          }
        ]
      },
      {
        "subcategory": "Bimlers",
        "items": [
          {
            "name": "Bimler A",
            "price": "177,39"
          },
          {
            "name": "Bimler B",
            "price": "177,39"
          },
          {
            "name": "Bimler C",
            "price": "177,39"
          }
        ]
      },
      {
        "subcategory": "PUL (Propulsor Universal Ligero)",
        "items": [
          {
            "name": "PUL (Todos los Modelos)",
            "price": "268,97"
          }
        ]
      },
      {
        "subcategory": "Aparatología apnea/ronquido",
        "items": [
          {
            "name": "A.S.P.L. Tensor del velo del paladar",
            "price": "169,08"
          },
          {
            "name": "Clearway Oral Appliance APNEA",
            "price": "496,10"
          },
          {
            "name": "D.A.M.A. - TCD",
            "price": "430,67"
          },
          {
            "name": "D.A.M.A TCD Durasoft férula de retención sup o inf. con acrílico",
            "price": "101,27"
          },
          {
            "name": "D.A.M.A. - TCD Durasoft",
            "price": "309,2"
          },
          {
            "name": "2 Bielas metálica para D.A.M.A. TCD con retenciones",
            "price": "84,00"
          },
          {
            "name": "Juego de bielas para D.A.M.A.-TCD",
            "price": "164,93"
          },
          {
            "name": "Dorsal (M.A.D)",
            "price": "328,94"
          },
          {
            "name": "Elasto apnea",
            "price": "202,32"
          },
          {
            "name": "Equalizer",
            "price": "190,89"
          },
          {
            "name": "Herbst – Apnea",
            "price": "263,55"
          },
          {
            "name": "IST-Herner bielas ajustables",
            "price": "403,71"
          },
          {
            "name": "IST- Herner Bielas Rígidas",
            "price": "358,01"
          },
          {
            "name": "Lyon elasto - apnea abierto",
            "price": "200,24"
          },
          {
            "name": "Lyon elast apnea cerrado",
            "price": "169,08"
          },
          {
            "name": "N.A.P.A.",
            "price": "251,09"
          },
          {
            "name": "Piezas de Fijación para IST/Herbst",
            "price": "20,19"
          },
          {
            "name": "Reposicionador mandibular apnea",
            "price": "185,70"
          },
          {
            "name": "S.N.O.A.R.",
            "price": "252,12"
          },
          {
            "name": "S.T.D (Snorling treatment device)",
            "price": "209,51"
          },
          {
            "name": "SAS-Zurich",
            "price": "265,63"
          },
          {
            "name": "Silensor",
            "price": "157,66"
          },
          {
            "name": "Snore guard",
            "price": "169,08"
          },
          {
            "name": "T.L.D. (Tongue locking device)",
            "price": "258,59"
          },
          {
            "name": "T.P.E.(Tongue positioner & exersice)",
            "price": "264,59"
          },
          {
            "name": "T.R.D.( Tongue retaining device)",
            "price": "424,44"
          },
          {
            "name": "TAP APNEA",
            "price": "410,94"
          },
          {
            "name": "TAP Apnea Duralastic",
            "price": "461,82"
          },
          {
            "name": "Tops – Tepper",
            "price": "186,74"
          },
          {
            "name": "Twin Block Protusión Regulable",
            "price": "235,51"
          }
        ]
      },
      {
        "subcategory": "Cefalometrías",
        "items": [
          {
            "name": "Escaneado de radiografía",
            "price": "15"
          },
          {
            "name": "Montaje de fichas de archivo y presentación",
            "price": "10,85"
          },
          {
            "name": "Trazado cefalométrico",
            "price": "44,58"
          }
        ]
      }
    ]
  },
  {
    "category": "Férulas",
    "groups": [
      {
        "subcategory": "ATM",
        "items": [
          {
            "name": "Auxiliar Oclusal Full Digital",
            "price": "74,66"
          },
          {
            "name": "Auxiliar Oclusal High Torque Plus",
            "price": "95,43"
          },
          {
            "name": "Férula de reposición anterior",
            "price": "101,77"
          },
          {
            "name": "Férula de descarga (Placa de relajación)",
            "price": "120"
          },
          {
            "name": "Férula Descompresora",
            "price": "119,43"
          },
          {
            "name": "Férula Michigan Full Digital Fresada",
            "price": "149,39"
          },
          {
            "name": "Férula Plana Full Digital Fresada",
            "price": "140,20"
          },
          {
            "name": "Refresar férula ya diseñada",
            "price": "75,70"
          },
          {
            "name": "Férula Michigan Full Digital Impresa V2",
            "price": "109,93"
          },
          {
            "name": "Férula Michigan Full Digital Impresa High Torque Plus",
            "price": "123,43"
          },
          {
            "name": "Férula Michigan Full Digital Impresa (Con Diseño) High Torque Soft",
            "price": "135,89"
          },
          {
            "name": "Férula Pankey",
            "price": "123,43"
          },
          {
            "name": "Férula plana inferior",
            "price": "119,43"
          },
          {
            "name": "Férula Plana superior",
            "price": "123,43"
          },
          {
            "name": "Férula Gelb",
            "price": "71,66"
          },
          {
            "name": "Férula Posicionadora Impresa / Estampada (Marpes)",
            "price": "38,35"
          },
          {
            "name": "Reimprimir Férula High Torque Plus",
            "price": "41,46"
          },
          {
            "name": "Imprimir Férula Míchigan Full Digital",
            "price": "41,46"
          }
        ]
      },
      {
        "subcategory": "Quirúrgicas",
        "items": [
          {
            "name": "Férula quirúrgica maxilar ortognática",
            "price": "101,77"
          },
          {
            "name": "Férula quirúrgica 2 micros",
            "price": "104,73"
          }
        ]
      },
      {
        "subcategory": "Aparatología elástica",
        "items": [
          {
            "name": "C MODELER Clase II",
            "price": "96,47"
          },
          {
            "name": "Posic. Bimax sin set-up CRISTALFLEX",
            "price": "107,85"
          },
          {
            "name": "Cubetas de blanqueamiento sobre modelos de escayola",
            "price": "41,46"
          },
          {
            "name": "Cubeta de blanqueamiento sup. e inf. sobre modelos digitales",
            "price": "61,19"
          },
          {
            "name": "Cubeta de blanqueamiento sup. o inf. sobre modelo digital",
            "price": "41,46"
          },
          {
            "name": "Llave termoplástica para diente",
            "price": "36,92"
          },
          {
            "name": "Posicionador elástico sin set-up Bioplast",
            "price": "124,47"
          },
          {
            "name": "Posicionador Bimax sin set-up ELASPLACER",
            "price": "98,54"
          },
          {
            "name": "Posicionador elástico SILASTO",
            "price": "175,47"
          },
          {
            "name": "Protector bucal Junior",
            "price": "93,35"
          },
          {
            "name": "Protector deportivo unimaxilar con pantalla",
            "price": "72,58"
          },
          {
            "name": "Protector bucal profesional / boxer",
            "price": "112,00"
          },
          {
            "name": "Posicionador Bimax sin set-up SIGNATURE",
            "price": "160,78"
          },
          {
            "name": "Protector bucal unimaxilar",
            "price": "47,60"
          }
        ]
      },
      {
        "subcategory": "Modelos y zocalados",
        "items": [
          {
            "name": "Duplicado de modelos y vaciado",
            "price": "12"
          },
          {
            "name": "Modelo de Estudio sup. con recorte Americano",
            "price": "81,93"
          },
          {
            "name": "Modelo de Estudio Inf. con recorte Americano",
            "price": "81,93"
          },
          {
            "name": "Modelo de Estudio recorte ABO plástico",
            "price": "70,50"
          },
          {
            "name": "Montaje en articulador ajustable",
            "price": "23,31"
          },
          {
            "name": "Vaciar impresion y zocalar modelo",
            "price": "8,77"
          },
          {
            "name": "Zocalar modelo con paralelismo",
            "price": "17,08"
          },
          {
            "name": "Zocalar modelo sin paralelismo",
            "price": "4,62"
          }
        ]
      }
    ]
  },
  {
    "category": "Componentes",
    "groups": [
      {
        "subcategory": "Ganchos y resortes",
        "items": [
          {
            "name": "Apoyo oclusal plano",
            "price": "8,77"
          },
          {
            "name": "Gancho Benac",
            "price": "11,89"
          },
          {
            "name": "Gancho Circunferencial doble Duyzins",
            "price": "12,92"
          },
          {
            "name": "Gancho Circunferencial",
            "price": "11"
          },
          {
            "name": "Gancho Crozat",
            "price": "15"
          },
          {
            "name": "Gancho de Adams",
            "price": "15,00"
          },
          {
            "name": "Gancho de Bola",
            "price": "11,42"
          },
          {
            "name": "Gancho simple",
            "price": "8,77"
          },
          {
            "name": "Ganchos de Tracción soldados",
            "price": "25,89"
          },
          {
            "name": "Resorte (Digital retroincisivos con o sin hélix)",
            "price": "15"
          },
          {
            "name": "Resorte cerrado continuo en 2 ansas",
            "price": "9,81"
          },
          {
            "name": "Resorte cerrado en ansa continuo",
            "price": "8,77"
          },
          {
            "name": "Resorte Coffin",
            "price": "19,65"
          },
          {
            "name": "Resorte de Woodside",
            "price": "27,96"
          },
          {
            "name": "Resorte de extremo libre en S",
            "price": "9,81"
          },
          {
            "name": "Resorte extemo libre en S 2 piezas",
            "price": "10,85"
          },
          {
            "name": "Resorte extremo libre en S+Hélix",
            "price": "9,81"
          },
          {
            "name": "Resorte de extremo libre + 2 Hélix",
            "price": "10,85"
          },
          {
            "name": "Resorte Movimiento Bucolingual",
            "price": "10,85"
          },
          {
            "name": "Resorte movimiento mesiodistal",
            "price": "13"
          },
          {
            "name": "Resorte Mov.Vertical",
            "price": "10,85"
          },
          {
            "name": "Tope Oclusal",
            "price": "12,92"
          },
          {
            "name": "Tope oclusal plano",
            "price": "8,77"
          },
          {
            "name": "Tope oclusal redondo",
            "price": "7,73"
          },
          {
            "name": "Tubo guía",
            "price": "8,77"
          }
        ]
      },
      {
        "subcategory": "Arcos y elementos de alambre",
        "items": [
          {
            "name": "Aco Trenzado simple",
            "price": "12,92"
          },
          {
            "name": "Arco Circunferencial",
            "price": "29,54"
          },
          {
            "name": "Arco de progenie",
            "price": "30"
          },
          {
            "name": "Arco de progenie con hélix",
            "price": "26,42"
          },
          {
            "name": "Arco de Progenie reforzado",
            "price": "36,27"
          },
          {
            "name": "Arco de tracción",
            "price": "21,23"
          },
          {
            "name": "Arco Especial",
            "price": "25,39"
          },
          {
            "name": "Arco placa de Andrews",
            "price": "30,04"
          },
          {
            "name": "Arco Quirúrgico",
            "price": "41,46"
          },
          {
            "name": "Arco Utilitario basico",
            "price": "20,19"
          },
          {
            "name": "Utilitario 1 loop",
            "price": "21,23"
          },
          {
            "name": "Arco vestibular simple adaptado",
            "price": "20,19"
          },
          {
            "name": "Arco vestibular simple",
            "price": "18,12"
          },
          {
            "name": "Brazo Bimler o similar",
            "price": "25,39"
          },
          {
            "name": "Brazo lateral adaptado soldado a bandas",
            "price": "9,35"
          },
          {
            "name": "Brazo o extensión de alambre soldado",
            "price": "5,65"
          },
          {
            "name": "Guía Sanders",
            "price": "27,96"
          },
          {
            "name": "Plano anterior metálico Planas",
            "price": "30,04"
          },
          {
            "name": "Reja lingual o hábitos",
            "price": "22,27"
          },
          {
            "name": "Arco vestibular Ricketts",
            "price": "19,15"
          },
          {
            "name": "Arco vestibular Ricketts + ansas caninas",
            "price": "21,23"
          },
          {
            "name": "Arco seccional con loops",
            "price": "21,23"
          }
        ]
      },
      {
        "subcategory": "Componentes de acrílico",
        "items": [
          {
            "name": "Aleta en acrílico",
            "price": "19,15"
          },
          {
            "name": "Base Acrilica especial coloreada",
            "price": "40,42"
          },
          {
            "name": "Base Acrilica Rosa o transparente",
            "price": "37,31"
          },
          {
            "name": "Boton para cementar acrilico",
            "price": "11,89"
          },
          {
            "name": "Pantalla anterior acrílica",
            "price": "27,96"
          },
          {
            "name": "Plano de mordida anterior",
            "price": "19,65"
          },
          {
            "name": "Plano de mordida posterior",
            "price": "19,65"
          },
          {
            "name": "Plano inclinado sup/inf",
            "price": "19,15"
          },
          {
            "name": "Plano sobre RPE",
            "price": "17,65"
          }
        ]
      },
      {
        "subcategory": "Componentes metálicos",
        "items": [
          {
            "name": "Análogo sobre modelo",
            "price": "88,27"
          },
          {
            "name": "Benefit Hybrid-Hyrax Abutment",
            "price": "86,08"
          },
          {
            "name": "Banda a medida",
            "price": "11,89"
          },
          {
            "name": "Banda a medida sobre modelo impreso",
            "price": "11,89"
          },
          {
            "name": "Banda anterior a medida",
            "price": "19,15"
          },
          {
            "name": "Banda Sinterizada 1 pz +d.digital",
            "price": "31,08"
          },
          {
            "name": "Banda Sinterizada 2 pz + d.digital",
            "price": "47,69"
          },
          {
            "name": "Band Sinterizada 3 pz + d.digital",
            "price": "58,04"
          },
          {
            "name": "Banda Sinterizada 4 pz + d.digital",
            "price": "71,54"
          },
          {
            "name": "Banda sinterizada 5 pz + d.digital",
            "price": "91,27"
          },
          {
            "name": "Banda Sinterizada 6 pz + d.digital",
            "price": "101,66"
          },
          {
            "name": "Apoyo lingual Sinterizado",
            "price": "5,65"
          },
          {
            "name": "Bielas para IST-HERNER",
            "price": "133,81"
          },
          {
            "name": "Juego tornillos retención para biela IST-Herner",
            "price": "39,39"
          },
          {
            "name": "Boton para cementar (base semicurva)",
            "price": "10,39"
          },
          {
            "name": "Cerrojo Técnica Wilson soldado a bandas",
            "price": "21,23"
          },
          {
            "name": "Plano anterior Planas",
            "price": "23,31"
          },
          {
            "name": "Plano metálico anterior",
            "price": "25,39"
          },
          {
            "name": "Plano metálico posterior",
            "price": "19,15"
          },
          {
            "name": "Soldadura eléctrica + Metálica",
            "price": "15,00"
          },
          {
            "name": "Soldadura eléctrica/láser",
            "price": "7,73"
          }
        ]
      },
      {
        "subcategory": "Tornillos",
        "items": [
          {
            "name": "Tornillo de expansión superior",
            "price": "11,89"
          },
          {
            "name": "Tornillo de expansión inferior",
            "price": "11,89"
          },
          {
            "name": "Tornillo en Abanico",
            "price": "29,00"
          },
          {
            "name": "Tornillo Tridireccional Bertoni",
            "price": "36,27"
          },
          {
            "name": "Tornillo Sagital maxi",
            "price": "11,89"
          },
          {
            "name": "Tornillo Sagital mini",
            "price": "11,89"
          },
          {
            "name": "Tornillo movimiento vestibular molar",
            "price": "70,54"
          },
          {
            "name": "Tornillo con arco",
            "price": "26,42"
          },
          {
            "name": "Tornillo de Tracción",
            "price": "18,62"
          },
          {
            "name": "Tornillo de disyunción 4 brazos",
            "price": "47,77"
          },
          {
            "name": "Disyunción ligero ORMCO",
            "price": "59,08"
          },
          {
            "name": "Microtornillo",
            "price": "16,04"
          },
          {
            "name": "Microtornillo con resorte",
            "price": "25,39"
          },
          {
            "name": "Microtornillo Versátil 11 ó 13 mm",
            "price": "69,46"
          },
          {
            "name": "Cazoleta + Tapa + Tornillo Microdent",
            "price": "75,70"
          },
          {
            "name": "Cepo para tope con tornillo",
            "price": "12,92"
          }
        ]
      },
      {
        "subcategory": "Set-Up",
        "items": [
          {
            "name": "Planificación Digital Micros",
            "price": "18,12"
          },
          {
            "name": "Set-Up de un diente",
            "price": "17,08"
          },
          {
            "name": "Set-Up Diagnóstico completo",
            "price": "158,7"
          }
        ]
      },
      {
        "subcategory": "Reparaciones",
        "items": [
          {
            "name": "Acrílico",
            "price": "15"
          },
          {
            "name": "Acrílico en reparaciones",
            "price": "15"
          },
          {
            "name": "Añadir arco",
            "price": "40,42"
          },
          {
            "name": "Añadir un diente",
            "price": "30,04"
          },
          {
            "name": "Añadir dos dientes",
            "price": "46,66"
          },
          {
            "name": "Añadir tres dientes",
            "price": "60,12"
          },
          {
            "name": "Cada diente a partir de tres",
            "price": "15,05"
          },
          {
            "name": "Añadir refuerzo lateral a placa o aleta inf.",
            "price": "5,65"
          },
          {
            "name": "Añadir resorte",
            "price": "18,12"
          },
          {
            "name": "Añadir Tornillo",
            "price": "37,31"
          },
          {
            "name": "Añadir tubos",
            "price": "20,19"
          },
          {
            "name": "Cambiar banda y soldar nueva",
            "price": "20,19"
          },
          {
            "name": "Recuperar banda",
            "price": "5,65"
          },
          {
            "name": "Compostura de acrílico",
            "price": "26,42"
          },
          {
            "name": "Compostura aparatología fija (3×3, 6×6,…)",
            "price": "17,08"
          },
          {
            "name": "Compostura arco vestibular (placas, doble arco, etc.)",
            "price": "41,46"
          },
          {
            "name": "Compostura arco de progenie",
            "price": "41,46"
          },
          {
            "name": "Incremento cambio arco simple a especial",
            "price": "11,89"
          },
          {
            "name": "Compostura doble arco para máscara de Delaire",
            "price": "47,69"
          },
          {
            "name": "Compostura Bionator",
            "price": "35,23"
          },
          {
            "name": "Compostura cambiar tornillo",
            "price": "41,46"
          },
          {
            "name": "Compostura de Adams",
            "price": "28,04"
          },
          {
            "name": "Compostura gancho de bola",
            "price": "30,04"
          },
          {
            "name": "Compostura planos",
            "price": "41,46"
          },
          {
            "name": "Reparar Adams",
            "price": "26,42"
          },
          {
            "name": "Compostura resorte",
            "price": "30.04"
          },
          {
            "name": "Corregir mordida aparato funcional",
            "price": "45,62"
          },
          {
            "name": "Corregir mordida Férula",
            "price": "23,81"
          },
          {
            "name": "Soldar tubo vestibular MIM simple incluído tubo",
            "price": "9,81"
          },
          {
            "name": "Soldar tubo vestibular triple conv. incluído tubo",
            "price": "13,96"
          },
          {
            "name": "Soldar Bracket vestibular simple incluído bracket",
            "price": "11,89"
          },
          {
            "name": "Soldar cerrojo lingual a banda incluido cerrojo",
            "price": "11,89"
          },
          {
            "name": "Soldar aditamento lingual a banda",
            "price": "7,73"
          },
          {
            "name": "Quitar tubo soldado a banda",
            "price": "4,62"
          },
          {
            "name": "Malla de retención soldada",
            "price": "13,96"
          },
          {
            "name": "Plancha sup o inf para Silensor sin bielas",
            "price": "51,85"
          },
          {
            "name": "Soldadura eléctrica + metálica",
            "price": "15,00"
          },
          {
            "name": "Soldadura eléctrica/ Laser",
            "price": "7,73"
          },
          {
            "name": "Reajustar aparatología fija",
            "price": "16,04"
          },
          {
            "name": "Reajustar placa",
            "price": "46,66"
          },
          {
            "name": "Limpiar, desincrustar, pulir y abrillantar aparato",
            "price": "16,04"
          },
          {
            "name": "Intervención mínima",
            "price": "18,12"
          },
          {
            "name": "Tablilla de dientes anterior",
            "price": "20,19"
          },
          {
            "name": "Tablilla de dientes posterior",
            "price": "20,19"
          }
        ]
      },
      {
        "subcategory": "Digital y 3D",
        "items": [
          {
            "name": "Alineador Invisible Perfect Aligner",
            "price": "50,00"
          },
          {
            "name": "2 Alineadores Invisibles Perfect Aligner",
            "price": "96,00"
          },
          {
            "name": "Alineador Invisible Perfect Aligner de 3 a 4",
            "price": "35,00"
          },
          {
            "name": "Alineador Invisible Perfect Aligner de 5 a 8",
            "price": "33,00"
          },
          {
            "name": "Alineador Invisible Perfect Aligne de 9 a 14",
            "price": "30,00"
          },
          {
            "name": "Alineador Invisible Perfect Aligner mas de 14",
            "price": "28,00"
          },
          {
            "name": "Plantilla de Atache",
            "price": "54,93"
          },
          {
            "name": "Alineador de Refinamiento",
            "price": "51,93"
          },
          {
            "name": "Estudio Caso Top 4",
            "price": "140,00"
          },
          {
            "name": "Estudio Caso Top 8",
            "price": "140,00"
          },
          {
            "name": "Estudio Caso Top 14",
            "price": "230,00"
          },
          {
            "name": "Estudio Caso Top 22",
            "price": "230,00"
          },
          {
            "name": "Estudio Caso Top 30",
            "price": "230,00"
          },
          {
            "name": "Estudio Caso Top 40",
            "price": "230,00"
          },
          {
            "name": "Tratamiento TOP 4 Excluído estudio)",
            "price": "130,00"
          },
          {
            "name": "Tratamiento TOP 8 Excluído estudio)",
            "price": "315,00"
          },
          {
            "name": "Tratamiento TOP 14 Excluído estudio)",
            "price": "405,00"
          },
          {
            "name": "Trat TOP 22 (Excluído estudio)",
            "price": "754,00"
          },
          {
            "name": "Trat TOP 30 (Excluído estudio)",
            "price": "1.348,00"
          },
          {
            "name": "Trat TOP 40 (Excluído estudio)",
            "price": "1765"
          },
          {
            "name": "IBT Posic. Brackets dis.digital e impresión (2 Arc)",
            "price": "110,97"
          },
          {
            "name": "IBT Posic. Brackets dis.digital e impresión (1 Arcada)",
            "price": "65,31"
          },
          {
            "name": "IBT Dis.digital e impresión (2 Arcadas)",
            "price": "78,81"
          },
          {
            "name": "IBT Dis. digital e impresión (1 Arcada)",
            "price": "46,66"
          },
          {
            "name": "IBT Posic. Brackets y dis.digital (2 Arcadas)",
            "price": "78,81"
          },
          {
            "name": "IBT Posic. brackets y dis.digital (1 Arcada)",
            "price": "46,66"
          },
          {
            "name": "IBT solo diseño digital",
            "price": "23,31"
          },
          {
            "name": "IBT Solo impresión 3D",
            "price": "22,27"
          },
          {
            "name": "Corte Digital de Cubeta IBT",
            "price": "3,12"
          },
          {
            "name": "Modelo 3D de trabajo preparación y proces. impreso en herradura Res. standar",
            "price": "15"
          },
          {
            "name": "Modelo 3D de trabajo preparado y procesado impreso Resina Standar",
            "price": "17,08"
          },
          {
            "name": "Modelo 3D Preparación y Procesado hasta 25 ml Resina Standar",
            "price": "19,15"
          },
          {
            "name": "Modelo 3D Preparacion y proces. de 25 a 50 ml Resina Standar",
            "price": "19,15"
          },
          {
            "name": "Modelo 3D Preparación y procesado de 50 a 75 ml Resina Standar",
            "price": "42,50"
          },
          {
            "name": "Modelo 3D de Trabajo Preparación y Procesado impreso Resina de Precisión",
            "price": "20,19"
          },
          {
            "name": "Modelo 3D Preparado y procesado Impreso hasta 25 ml Resina de Precisión",
            "price": "23,31"
          },
          {
            "name": "Modelo 3D de Trabajo Prepapración y procesado impreso de 25 a 50 ml Res. de Precisión",
            "price": "35,23"
          },
          {
            "name": "Modelo 3D Prep y Proc. Impreso de 50 a 75 m. Res. de Precisión",
            "price": "42,5"
          },
          {
            "name": "Modelo 3D preparación y procesado hasta 25 ml Nexdent",
            "price": "29"
          },
          {
            "name": "Modelo 3D Preparación y procesado de 25 a 50 ml Nexdent",
            "price": "38,35"
          },
          {
            "name": "Hemiarcada Modelo 3D de trabajo preparación y procesado impreso resina precisión",
            "price": "21,23"
          },
          {
            "name": "Muñón Desmontable Resina de Precisión",
            "price": "10,85"
          },
          {
            "name": "Post Procesado Digital de modelos",
            "price": "10,39"
          },
          {
            "name": "Post Procesado Dicom",
            "price": "22,27"
          },
          {
            "name": "Preparación Digital de Modelos",
            "price": "4,62"
          },
          {
            "name": "Preparación digital de Modelos y análisis para Orthosystem",
            "price": "67,50"
          },
          {
            "name": "Reimprimir Férula High Torque Plus",
            "price": "39,46"
          },
          {
            "name": "Imprimir Férula Michigan Full Digital",
            "price": "39,46"
          },
          {
            "name": "Expansor Bioactivo",
            "price": "70,50"
          },
          {
            "name": "Guardar Archivo digital",
            "price": "6,23"
          },
          {
            "name": "Guía Quirúrgica impresa para 2 implantes",
            "price": "108,89"
          },
          {
            "name": "Guía Quirúrgica para 1 ó 2 micros",
            "price": "89"
          },
          {
            "name": "Set Up Digital para Ortodoncia lingual",
            "price": "290,55"
          },
          {
            "name": "Set Up Diagnóstico Digital 1 Arcada",
            "price": "97,62"
          },
          {
            "name": "Set Up Digital para Ortodoncia Lingual 1 Arc. incl. modelo 3D",
            "price": "158,89"
          },
          {
            "name": "Set-Up Digital 1 pieza",
            "price": "7,73"
          },
          {
            "name": "Diseño Digital de Sonrisa",
            "price": "54"
          },
          {
            "name": "Zocalado y Pre set-up de dos modelos",
            "price": "30,04"
          },
          {
            "name": "Zocalado y Pre set-up de un modelo",
            "price": "18,12"
          },
          {
            "name": "Escaneado y digitalización de Modelos",
            "price": "13,50"
          },
          {
            "name": "Diseño digital Marpe",
            "price": "86,08"
          },
          {
            "name": "Llave digital para diente, diseño e impresión",
            "price": "41,55"
          },
          {
            "name": "Encerado digital 1 Diente",
            "price": "11,80"
          }
        ]
      }
    ]
  }
];
