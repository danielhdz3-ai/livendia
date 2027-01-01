import type { Redirect } from "next/dist/lib/load-custom-routes";

/**
 * 301 de URLs que GSC reporta como 404 o error de redirección (descubiertas por enlaces
 * legacy, slugs de distrito distintos entre clústeres o rutas renombradas).
 */
export const SEO_LEGACY_REDIRECTS: Redirect[] = [
  {
    source: "/mes",
    destination: "/precios",
    statusCode: 301,
  },
  {
    source: "/gestoria/mallorca",
    destination: "/servicios/administracion-alquiler-local/mallorca",
    statusCode: 301,
  },
  {
    source: "/gestoria/barcelona-nou-barris",
    destination: "/gestoria/barcelona",
    statusCode: 301,
  },
  {
    source: "/gestoria/barcelona-sant-marti",
    destination: "/gestoria/barcelona",
    statusCode: 301,
  },
  {
    source: "/gestoria/barcelona-ciutat-vella",
    destination: "/gestoria/barcelona",
    statusCode: 301,
  },
  {
    source: "/servicios/administracion-alquiler-local/barcelona-:barrio",
    destination: "/administracion-alquiler/barcelona/:barrio",
    statusCode: 301,
  },
  {
    source: "/servicios/contrato-alquiler-habitacion-local",
    destination: "/servicios/contrato-alquiler-habitacion",
    statusCode: 301,
  },
  {
    source: "/servicios/contrato-alquiler-habitacion-local/:slug*",
    destination: "/servicios/contrato-alquiler-habitacion/:slug*",
    statusCode: 301,
  },
  {
    source: "/servicios/contrato-alquiler-opcion-compra-local",
    destination: "/servicios/contrato-alquiler-opcion-compra",
    statusCode: 301,
  },
  {
    source: "/servicios/contrato-arras-local/barcelona-ciutat-vella",
    destination: "/servicios/contrato-arras-local/barcelona-gotic",
    statusCode: 301,
  },
  {
    source: "/servicios/contrato-arras-local/barcelona-sant-marti",
    destination: "/servicios/contrato-arras-local/barcelona-poblenou",
    statusCode: 301,
  },
  {
    source: "/servicios/contrato-arras-local/barcelona-nou-barris",
    destination: "/servicios/contrato-arras-local/barcelona",
    statusCode: 301,
  },
  {
    source: "/servicios/contrato-arras-local/barcelona-horta-guinardo",
    destination: "/servicios/contrato-arras-local/barcelona",
    statusCode: 301,
  },
  {
    source: "/servicios/contrato-arras-local/barcelona-sant-andreu",
    destination: "/servicios/contrato-arras-local/barcelona",
    statusCode: 301,
  },
  {
    source: "/servicios/contrato-arras-local/barcelona-sarria-sant-gervasi",
    destination: "/servicios/contrato-arras-local/barcelona-sarria",
    statusCode: 301,
  },
  {
    source: "/respuestas/cuanto-cuesta-gestoria-inmobiliaria",
    destination: "/blog/cuanto-cuesta-una-gestoria-inmobiliaria",
    statusCode: 301,
  },
  {
    source: "/respuestas/inquilino-no-paga-alquiler",
    destination: "/blog/que-pasa-si-el-inquilino-no-paga",
    statusCode: 301,
  },
  {
    source: "/respuestas/que-es-contrato-arras",
    destination: "/blog/que-es-un-contrato-de-arras",
    statusCode: 301,
  },
  {
    source: "/respuestas/arras-penitenciales-o-confirmatorias",
    destination: "/blog/diferencia-arras-penitenciales-confirmatorias",
    statusCode: 301,
  },
  {
    source: "/respuestas/redactar-contrato-alquiler-particulares",
    destination: "/blog/redactar-contrato-alquiler-entre-particulares-guia-2026",
    statusCode: 301,
  },
  {
    source: "/respuestas/comprar-piso-sin-agencia-guia",
    destination: "/blog/comprar-piso-entre-particulares-sin-agencia-guia-completa",
    statusCode: 301,
  },
  {
    source: "/respuestas/alquiler-habitacion-piso-compartido",
    destination: "/blog/particular-alquila-habitacion-guia-contrato-2026",
    statusCode: 301,
  },
  {
    source: "/respuestas/delegar-contacto-inquilino",
    destination: "/blog/delegar-contacto-inquilino-propietario",
    statusCode: 301,
  },
  {
    source: "/respuestas/zonas-tensionadas-alquiler-2026",
    destination: "/blog/ley-vivienda-2026-zonas-tensionadas-limite-alquiler",
    statusCode: 301,
  },
  {
    source: "/vender-piso-sin-inmobiliaria-valencia",
    destination: "/vender-piso-sin-inmobiliaria/valencia",
    statusCode: 301,
  },
  {
    source: "/vender-piso-sin-inmobiliaria-madrid",
    destination: "/vender-piso-sin-inmobiliaria/madrid",
    statusCode: 301,
  },
  {
    source: "/vender-piso-sin-inmobiliaria-sevilla",
    destination: "/vender-piso-sin-inmobiliaria/sevilla",
    statusCode: 301,
  },
  {
    source: "/vender-piso-sin-inmobiliaria-malaga",
    destination: "/vender-piso-sin-inmobiliaria/malaga",
    statusCode: 301,
  },
  {
    source: "/vender-piso-sin-inmobiliaria-granada",
    destination: "/vender-piso-sin-inmobiliaria/granada",
    statusCode: 301,
  },
];