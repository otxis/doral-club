export type Language = 'es' | 'en';
export type AppView = 'vista' | 'lotes' | 'interiores' | 'contacto';

export interface MasterplanPinCopy {
  title: string;
  categoryLabel: string;
  description: string;
  highlight: string;
}

export interface TranslationSchema {
  brand: {
    name: string;
    subtitle: string;
    region: string;
    preloaderLine: string;
  };
  nav: {
    vista: string;
    lotes: string;
    interiores: string;
    contacto: string;
    ariaMain: string;
    skipToContent: string;
  };
  telemetry: {
    scroll: string;
    chapters: [string, string, string, string, string, string, string];
  };
  vista: {
    hero: {
      eyebrow: string;
      headlineLines: [string, string];
      tagline: string;
      scrollCue: string;
      exploreResidences: string;
    };
    manifesto: {
      eyebrow: string;
      lines: [string, string, string];
      body: string;
      aerialEyebrow: string;
      aerialTitle: string;
      aerialCaption: string;
      aerialGalleryLabel: string;
      aerialViews: Array<{
        id: 'clubCore' | 'panoramicRoute90' | 'eastSports' | 'westClub';
        label: string;
        caption: string;
      }>;
    };
    stats: {
      eyebrow: string;
      items: Array<{
        value: number;
        suffix: string;
        label: string;
        detail: string;
      }>;
    };
    commercial: {
      eyebrow: string;
      titleLines: [string, string];
      lead: string;
      corridorTag: string;
      captionEyebrow: string;
      captionTitle: string;
      captionBody: string;
      features: Array<{
        id: 'station' | 'retail' | 'parking' | 'route90';
        index: string;
        title: string;
        detail: string;
      }>;
    };
    masterplan: {
      eyebrow: string;
      titleLines: [string, string];
      lead: string;
      hint: string;
      exploreCue: string;
      layersLabel: string;
      layers: {
        base: string;
        stages: string;
      };
      filters: {
        all: string;
        club: string;
        stages: string;
        access: string;
      };
      pins: Record<string, MasterplanPinCopy>;
    };
    location: {
      eyebrow: string;
      titleLines: [string, string];
      lead: string;
      originLabel: string;
      distanceBadge: string;
      ringsLabel: string;
      routes: Array<{
        id: 'san-antero' | 'playa-bolivar' | 'playa-blanca' | 'covenas';
        name: string;
        metric: string;
        subtitle: string;
        detail: string;
      }>;
      serviceNoteTitle: string;
      serviceNoteBody: string;
    };
    amenities: {
      eyebrow: string;
      titleLines: [string, string];
      lead: string;
      editorialItems: {
        piscina: {
          index: string;
          eyebrow: string;
          title: string;
          body: string;
          secondaryCaption: string;
        };
        salon: {
          index: string;
          eyebrow: string;
          title: string;
          body: string;
          secondaryCaption: string;
        };
        parque: {
          index: string;
          eyebrow: string;
          title: string;
          body: string;
        };
        porteria: {
          index: string;
          eyebrow: string;
          title: string;
          body: string;
        };
      };
      openAirTitle: string;
      openAirEyebrow: string;
      noRenderItems: Array<{
        id: 'bbq' | 'picnic' | 'deportiva';
        index: string;
        title: string;
        description: string;
        tag: string;
      }>;
      nextPortalEyebrow: string;
      nextPortalTitle: string;
      nextPortalCta: string;
    };
  };
  lotes: {
    eyebrow: string;
    titleLines: [string, string];
    lead: string;
    map: {
      eyebrow: string;
      title: string;
      zoomIn: string;
      zoomOut: string;
      zoomReset: string;
      panHint: string;
    };
    controls: {
      searchPlaceholder: string;
      searchLabel: string;
      clearSearch: string;
      allBlocks: string;
      blockPrefix: string;
      blockLabel: string;
    };
    summary: {
      allTitle: string;
      lotsLabel: string;
      totalAreaLabel: string;
      rangeLabel: string;
      planNote: string;
      showingCount: string;
    };
    table: {
      lotCol: string;
      blockCol: string;
      blockAndLotCol: string;
      areaCol: string;
      referenceCol: string;
      referenceValue: string;
      showMoreCta: string;
      remainingSuffix: string;
      emptyTitle: string;
      emptyBody: string;
      showAllBlocksCta: string;
    };
    floatingCard: {
      lotLabel: string;
      blockLabel: string;
      areaLabel: string;
    };
    cta: {
      eyebrow: string;
      title: string;
      contactButton: string;
      interiorsButton: string;
    };
  };
  interiores: {
    eyebrow: string;
    title: string;
    subtitle: string;
    dragHint: string;
    prev: string;
    next: string;
    enterCta: string;
    enteringLabel: string;
    backToDeck: string;
    tabs: {
      gallery: string;
      floorplan: string;
    };
    zoomIn: string;
    zoomOut: string;
    zoomReset: string;
    zoomHint: string;
    programTitle: string;
    planUnavailableTitle: string;
    planUnavailableBody: string;
    swipeTip: string;
    residences: {
      tipoA: {
        code: string;
        name: string;
        levels: string;
        tagline: string;
        summary: string;
        specs: string[];
        program: string[];
        photos: {
          fachada: { title: string; caption: string };
          cocinaComedor: { title: string; caption: string };
          salaExterna: { title: string; caption: string };
          terrazaPiscina: { title: string; caption: string };
          habitacion: { title: string; caption: string };
          bano: { title: string; caption: string };
        };
        plans: {
          clean: string;
          sheet: string;
        };
      };
      tipoA2: {
        code: string;
        name: string;
        levels: string;
        tagline: string;
        summary: string;
        specs: string[];
        program: string[];
        photos: {
          fachada: { title: string; caption: string };
          dobleAltura: { title: string; caption: string };
          mezzanineTv: { title: string; caption: string };
          habitacion: { title: string; caption: string };
          bano: { title: string; caption: string };
        };
        plans: {
          level1: string;
          level2: string;
          sheet: string;
        };
      };
      tipoB: {
        code: string;
        name: string;
        levels: string;
        tagline: string;
        summary: string;
        specs: string[];
        program: string[];
        photos: {
          fachada: { title: string; caption: string };
          comedorSala: { title: string; caption: string };
          cocinaComedor: { title: string; caption: string };
          habitacion: { title: string; caption: string };
          bano: { title: string; caption: string };
        };
        plans: {
          clean: string;
          sheet: string;
        };
      };
    };
  };
  contacto: {
    eyebrow: string;
    titleLines: [string, string];
    lead: string;
    blocks: {
      location: {
        index: string;
        title: string;
        primary: string;
        secondary: string;
        note: string;
      };
      hours: {
        index: string;
        title: string;
        rows: Array<{ label: string; value: string }>;
        note: string;
      };
      lines: {
        index: string;
        title: string;
        advisorRole: string;
        advisorName: string;
        phoneLabel: string;
        phoneDisplay: string;
        phoneHref: string;
        whatsappHref: string;
        whatsappCta: string;
        emailLabel: string;
        emailDisplay: string;
        emailHref: string;
        note: string;
      };
      dossier: {
        index: string;
        title: string;
        description: string;
        downloadReadyCta: string;
        preparingCta: string;
        preparingNote: string;
        preparingToast: string;
      };
    };
    colophon: {
      disclaimer: string;
      backToOverview: string;
    };
  };
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  es: {
    brand: {
      name: 'El Doral San Antero',
      subtitle: 'Club Campestre y de Playa',
      region: 'San Antero · Córdoba · Caribe Colombiano',
      preloaderLine: 'Club Campestre y de Playa · San Antero',
    },
    nav: {
      vista: 'Vista',
      lotes: 'Lotes',
      interiores: 'Interiores',
      contacto: 'Contacto',
      ariaMain: 'Navegación principal',
      skipToContent: 'Saltar al contenido principal',
    },
    telemetry: {
      scroll: 'Explorar',
      chapters: ['Portada', 'Conjunto', 'Cifras', 'Comercial', 'Masterplan', 'Ubicación', 'Amenidades'],
    },
    vista: {
      hero: {
        eyebrow: 'San Antero · Caribe Colombiano',
        headlineLines: ['El Doral', 'San Antero'],
        tagline: 'Club Campestre y de Playa · Catorce hectáreas de arquitectura serena a diez minutos del mar.',
        scrollCue: 'Deslizar para recorrer',
        exploreResidences: 'Explorar Interiores',
      },
      manifesto: {
        eyebrow: 'Arquitectura de Baja Densidad',
        lines: [
          'Un refugio campestre diseñado',
          'al ritmo pausado de la brisa',
          'y el verde del Caribe.',
        ],
        body: 'El Doral San Antero integra 147 lotes y residencias contemporáneas entre alamedas arboladas, espejos de agua y un club social concebido para habitar todo el año con privacidad, sombra natural y cercanía inmediata a las playas del Golfo de Morrosquillo.',
        aerialEyebrow: 'Implantación Arquitectónica 3D',
        aerialTitle: 'Urbanismo abierto al paisaje',
        aerialCaption: 'Vías arboladas, retiros generosos y núcleo social articulado en torno a la piscina principal y el bohío.',
        aerialGalleryLabel: 'Perspectivas aéreas del conjunto',
        aerialViews: [
          {
            id: 'clubCore',
            label: 'Núcleo Social',
            caption: 'Vías arboladas, retiros generosos y núcleo social articulado en torno a la piscina principal y el bohío.',
          },
          {
            id: 'panoramicRoute90',
            label: 'Panorámica Ruta 90',
            caption: 'Integración completa de las 14 hectáreas con el área comercial y estación de servicio sobre el corredor vial.',
          },
          {
            id: 'eastSports',
            label: 'Eje Oriental',
            caption: 'Perspectiva desde el costado oriental integrando zona deportiva, parque infantil y alamedas residenciales.',
          },
          {
            id: 'westClub',
            label: 'Vista Occidental',
            caption: 'Trazado geométrico de los 147 lotes con amplias áreas verdes y transición natural hacia el bosque nativo.',
          },
        ],
      },
      stats: {
        eyebrow: 'Escala del Proyecto',
        items: [
          {
            value: 14,
            suffix: '',
            label: 'Hectáreas',
            detail: 'Extensión campestre rodeada de bosque nativo',
          },
          {
            value: 147,
            suffix: '',
            label: 'Lotes / Unidades',
            detail: 'Desarrollo por etapas de baja densidad',
          },
          {
            value: 400,
            suffix: ' m²',
            label: 'Área desde',
            detail: 'Amplitud espacial pensada para la vida exterior',
          },
          {
            value: 10,
            suffix: ' min',
            label: 'a Playa Blanca / Bolívar',
            detail: 'Acceso directo por corredor costero',
          },
        ],
      },
      commercial: {
        eyebrow: 'Frente Comercial & Valorización',
        titleLines: ['Área Comercial y', 'Estación de Servicio'],
        lead: 'Un nodo de conveniencia y alta visibilidad sobre el corredor vial principal que potencia la valorización patrimonial del proyecto y resuelve el abastecimiento diario de residentes, visitantes y viajeros hacia el Golfo de Morrosquillo.',
        corridorTag: 'Frente directo sobre la Ruta Nacional 90',
        captionEyebrow: 'Motor de Valorización',
        captionTitle: 'Servicio inmediato sin salir del entorno',
        captionBody: 'Integrado estratégicamente en el borde vial independiente de la zona residencial privada, preservando la calma interior del club mientras aporta flujo, plusvalía y comodidad cotidiana.',
        features: [
          {
            id: 'station',
            index: '01',
            title: 'Estación de Servicio',
            detail: 'Infraestructura moderna de abastecimiento y atención continua en el frente principal.',
          },
          {
            id: 'retail',
            index: '02',
            title: 'Locales Comerciales Arquitectónicos',
            detail: 'Pabellón de comercio, cafés y servicios de conveniencia con lenguaje contemporáneo.',
          },
          {
            id: 'parking',
            index: '03',
            title: 'Parqueaderos Integrados',
            detail: 'Bahías amplias de acceso ágil, circulación cómoda y zonas arboladas de espera.',
          },
          {
            id: 'route90',
            index: '04',
            title: 'Acceso Directo sobre la Ruta 90',
            detail: 'Conexión inmediata con el corredor San Antero — Coveñas de alto dinamismo turístico.',
          },
        ],
      },
      masterplan: {
        eyebrow: 'Masterplan Interactivo',
        titleLines: ['Cada espacio trazado', 'con precisión bioclimática'],
        lead: 'Explore la implantación cenital del conjunto. Seleccione o pase sobre los marcadores para conocer el club social, las zonas recreativas y la distribución de etapas.',
        hint: 'Toque o pase el cursor sobre cada pin para explorar',
        exploreCue: 'Toca un punto para explorar',
        layersLabel: 'Capas del Masterplan',
        layers: {
          base: 'Implantación',
          stages: 'Etapas 1–4',
        },
        filters: {
          all: 'Todo el Conjunto',
          club: 'Club & Amenidades',
          stages: 'Etapas 1–4',
          access: 'Accesos & Expansión',
        },
        pins: {
          porteria: {
            title: 'Portería Monumental',
            categoryLabel: 'Acceso & Seguridad',
            description: 'Pórtico arquitectónico en piedra natural y madera tropical con control vehicular y peatonal 24/7.',
            highlight: 'Acceso principal norte',
          },
          salon: {
            title: 'Salón Social',
            categoryLabel: 'Club Social',
            description: 'Pabellón contemporáneo de techo en caña tejida, lounges abiertos, terraza y bahía de parqueo para visitantes.',
            highlight: 'Arquitectura abierta ventilada',
          },
          piscina: {
            title: 'Piscina y Bohío',
            categoryLabel: 'Club Social',
            description: 'Espejo de agua principal con asoleadoras, sombrillas de palma y gran bohío cubierto para encuentros familiares.',
            highlight: 'Corazón social del club',
          },
          parque: {
            title: 'Parque Infantil',
            categoryLabel: 'Recreación Familiar',
            description: 'Estaciones lúdicas en madera natural integradas bajo sombra de palmeras y entorno paisajístico seguro.',
            highlight: 'Conexión directa al bohío',
          },
          deportiva: {
            title: 'Zona Deportiva',
            categoryLabel: 'Bienestar & Deporte',
            description: 'Cancha múltiple y espacios activos rodeados de vegetación tropical para prácticas recreativas al aire libre.',
            highlight: 'Sector nororiental activo',
          },
          etapa1: {
            title: 'Etapa 1',
            categoryLabel: 'Sector Residencial',
            description: 'Primera franja residencial con proximidad inmediata al Salón Social, la piscina principal y el eje central de palmeras.',
            highlight: 'Cercanía directa al Club',
          },
          etapa2: {
            title: 'Etapa 2',
            categoryLabel: 'Sector Residencial',
            description: 'Manzanas residenciales en el costado nororiental, enlazadas con la zona deportiva y el borde arbóreo natural.',
            highlight: 'Borde natural nororiental',
          },
          etapa3: {
            title: 'Etapa 3',
            categoryLabel: 'Sector Residencial',
            description: 'Sector residencial suroriental con conectividad ágil hacia el acceso vial y la zona de servicios comerciales.',
            highlight: 'Conectividad vial directa',
          },
          etapa4: {
            title: 'Etapa 4',
            categoryLabel: 'Sector Residencial',
            description: 'Alamedas residenciales occidentales de perfil tranquilo, independientes y rodeadas de reserva verde.',
            highlight: 'Privacidad y calma occidental',
          },
          expansion: {
            title: 'Zona de Futura Expansión',
            categoryLabel: 'Reserva Estratégica',
            description: 'Polígono verde reservado para crecimiento futuro y valorización patrimonial de largo plazo del club.',
            highlight: 'Reserva patrimonial del proyecto',
          },
          estacion: {
            title: 'Estación de Servicio & Área Comercial',
            categoryLabel: 'Comercio de Entrada',
            description: 'Complejo de conveniencia sobre la Ruta 90 con estación de servicio, parqueaderos integrados y locales arquitectónicos.',
            highlight: 'Frente directo sobre la Ruta 90',
          },
        },
      },
      location: {
        eyebrow: 'Ubicación & Conectividad Costera',
        titleLines: ['Conectado al mar,', 'resguardado en el campo'],
        lead: 'Ubicado sobre el corredor vial San Antero — Coveñas (Ruta 90), a 2,5 km del parque de San Antero, con conexión directa hacia Punta Bolívar al norte, Playa Blanca al noroeste y Coveñas al noreste.',
        originLabel: 'El Doral San Antero',
        distanceBadge: '2,5 km del parque de San Antero · Ruta 90',
        ringsLabel: 'Radios de conectividad vial: 5, 10 y 15 minutos',
        routes: [
          {
            id: 'san-antero',
            name: 'Parque de San Antero',
            metric: '2,5 km',
            subtitle: 'Suroeste · Centro urbano',
            detail: 'A menos de 5 minutos por la Ruta 90 hacia servicios urbanos.',
          },
          {
            id: 'playa-bolivar',
            name: 'Playa Bolívar / Punta Bolívar',
            metric: 'Norte',
            subtitle: 'Punta norte costera · ~10 min',
            detail: 'Ruta directa al norte hacia la punta peninsular y el mar abierto.',
          },
          {
            id: 'playa-blanca',
            name: 'Playa Blanca',
            metric: '10 min',
            subtitle: 'Noroeste · Bahía serena',
            detail: 'Acceso ágil hacia la franja costera noroeste de aguas tranquilas.',
          },
          {
            id: 'covenas',
            name: 'Coveñas',
            metric: '15 min',
            subtitle: 'Noreste · Destino náutico',
            detail: 'Conexión continua por el corredor vial hacia la zona turística.',
          },
        ],
        serviceNoteTitle: 'Frente Vial sobre Ruta 90',
        serviceNoteBody: 'Conectividad privilegiada entre el centro de San Antero y toda la franja de playas del Golfo de Morrosquillo.',
      },
      amenities: {
        eyebrow: 'Vida de Club & Paisaje',
        titleLines: ['Espacios pensados para', 'prolongar el día al aire libre'],
        lead: 'Materiales honestos —piedra coralina, maderas cálidas, caña tejida y paisajismo nativo— dan forma a una colección de amenidades que equilibran encuentro social y calma campestre.',
        editorialItems: {
          piscina: {
            index: '01',
            eyebrow: 'Agua & Sombra',
            title: 'Piscina Principal y Bohío',
            body: 'Un gran espejo de agua enmarcado por asoleadoras en madera, palmas reales y un bohío de palma tejida donde la brisa circula libremente durante todo el día.',
            secondaryCaption: 'Perspectiva del solárium, espejos de agua y zonas de descanso.',
          },
          salon: {
            index: '02',
            eyebrow: 'Encuentro & Arquitectura',
            title: 'Salón Social Interior y Exterior',
            body: 'Cubierta en caña trenzada, muros en piedra natural y ventanales de piso a techo que abren los salones lounge directamente hacia la piscina y los jardines.',
            secondaryCaption: 'Fachada exterior del pabellón social y plazoleta de llegada.',
          },
          parque: {
            index: '03',
            eyebrow: 'Infancia en Libertad',
            title: 'Parque Infantil Natural',
            body: 'Juegos de escalada y senderos en madera natural rodeados de palmas y zonas blandas, conectados visualmente con el bohío familiar.',
          },
          porteria: {
            index: '04',
            eyebrow: 'Llegada & Respaldo',
            title: 'Acceso a la vida de tus sueños',
            body: 'El umbral del conjunto recibe con muros de piedra rústica, cubierta flotante en madera y control de acceso permanente para la tranquilidad de residentes e invitados.',
          },
        },
        openAirEyebrow: 'Amenidades Complementarias al Aire Libre',
        openAirTitle: 'Naturaleza activa en todo el perímetro',
        noRenderItems: [
          {
            id: 'bbq',
            index: '05',
            title: 'Zona BBQ',
            description: 'Estaciones gastronómicas al aire libre integradas al paisajismo para celebraciones y asados en familia.',
            tag: 'Encuentro Gastronómico',
          },
          {
            id: 'picnic',
            index: '06',
            title: 'Zona Picnic',
            description: 'Praderas sombreadas por árboles nativos dispuestas para tardes de descanso, lectura y convivencia campestre.',
            tag: 'Reserva Verde',
          },
          {
            id: 'deportiva',
            index: '07',
            title: 'Zona Deportiva',
            description: 'Cancha múltiple y circuito de actividad física al aire libre en el costado nororiental del masterplan.',
            tag: 'Bienestar Activo',
          },
        ],
        nextPortalEyebrow: 'Siguiente Capítulo',
        nextPortalTitle: 'Descubra las tres tipologías residenciales por dentro',
        nextPortalCta: 'Ir a Interiores',
      },
    },
    lotes: {
      eyebrow: 'Cuadro General de Lotes',
      titleLines: ['147 lotes organizados', 'en 13 manzanas (A–M)'],
      lead: 'Explore el plano cenital numerado con zoom interactivo, filtre por manzana y consulte el área exacta de cada lote según el cuadro oficial del masterplan.',
      map: {
        eyebrow: 'Plano Cenital Numerado',
        title: 'Ubicación de lotes 1 al 147',
        zoomIn: 'Acercar',
        zoomOut: 'Alejar',
        zoomReset: 'Restablecer',
        panHint: 'Use los controles de zoom o doble clic para acercar · Arrastre para recorrer el plano',
      },
      controls: {
        searchPlaceholder: 'Buscar lote (ej. 45)',
        searchLabel: 'Buscar por número de lote',
        clearSearch: 'Limpiar búsqueda',
        allBlocks: 'Todas',
        blockPrefix: 'Mz.',
        blockLabel: 'Manzana',
      },
      summary: {
        allTitle: 'Todas las manzanas (A–M)',
        lotsLabel: 'Lotes',
        totalAreaLabel: 'Área total en plano',
        rangeLabel: 'Rango de áreas',
        planNote: 'El área total de cada manzana se transcribió del cuadro general del plano.',
        showingCount: 'Mostrando',
      },
      table: {
        lotCol: 'Lote',
        blockCol: 'Manzana',
        blockAndLotCol: 'Manzana y Lote',
        areaCol: 'Área',
        referenceCol: 'Ubicación / Referencia',
        referenceValue: 'Conjunto Campestre · San Antero',
        showMoreCta: 'Ver más lotes',
        remainingSuffix: 'restantes',
        emptyTitle: 'Sin lotes en este filtro',
        emptyBody: 'No se encontró ese número de lote dentro de la manzana seleccionada.',
        showAllBlocksCta: 'Ver en todas las manzanas',
      },
      floatingCard: {
        lotLabel: 'Lote',
        blockLabel: 'Manzana',
        areaLabel: 'Área',
      },
      cta: {
        eyebrow: 'Asesoría de Disponibilidad',
        title: '¿Le interesa un lote o manzana específica?',
        contactButton: 'Ir a Contacto',
        interiorsButton: 'Ver Interiores',
      },
    },
    interiores: {
      eyebrow: 'Colección Residencial',
      title: 'Arquitectura Interior',
      subtitle: 'Deslice la baraja para explorar cada tipología e ingrese con vista inmersiva a sus ambientes y planos arquitectónicos.',
      dragHint: 'Arrastre la tarjeta o use las flechas',
      prev: 'Anterior',
      next: 'Siguiente',
      enterCta: 'Ver por dentro',
      enteringLabel: 'Ingresando a la residencia',
      backToDeck: 'Volver a tipologías',
      tabs: {
        gallery: 'Galería Interior',
        floorplan: 'Plano Arquitectónico',
      },
      zoomIn: 'Acercar',
      zoomOut: 'Alejar',
      zoomReset: 'Restablecer',
      zoomHint: 'Use la rueda o los controles para ampliar · Arrastre para recorrer el plano',
      programTitle: 'Programa Arquitectónico',
      planUnavailableTitle: 'Plano en preparación',
      planUnavailableBody: 'La lámina técnica de esta tipología estará disponible próximamente.',
      swipeTip: 'Deslice o utilice las flechas ← →',
      residences: {
        tipoA: {
          code: '01 / 03',
          name: 'Vivienda Tipo A',
          levels: '1 Planta',
          tagline: 'Vida horizontal abierta al patio interior y la piscina privada.',
          summary: 'Residencia de un nivel que articula tres alcobas con baño privado, patio interior central, zona social integrada y terraza cubierta con piscina.',
          specs: [
            '1 Planta',
            '3 Alcobas con baño privado',
            'Patio interior',
            'Sala externa / Piscina',
            'Zona de parqueo',
          ],
          program: [
            '3 alcobas independientes con baño privado (W.C.)',
            'Salón y comedor abiertos de ventilación cruzada',
            'Cocina integrada con isla social y zona de labores',
            'Patio interior de transición verde y luz natural',
            'Sala externa cubierta con proyección a piscina privada',
            'Zona de parqueo doble con acceso directo',
          ],
          photos: {
            fachada: {
              title: 'Fachada Principal',
              caption: 'Volumetría limpia en tonos arena, pérgola en madera y celosías bioclimáticas.',
            },
            cocinaComedor: {
              title: 'Cocina y Comedor',
              caption: 'Espacio gastronómico luminoso con carpintería natural y salida fluida hacia el patio.',
            },
            salaExterna: {
              title: 'Sala Externa y Terraza',
              caption: 'Continuidad entre interior y exterior bajo cubierta cálida para disfrutar la brisa.',
            },
            terrazaPiscina: {
              title: 'Terraza con Piscina',
              caption: 'Ambiente privado de descanso y agua integrado al jardín residencial.',
            },
            habitacion: {
              title: 'Alcoba Principal',
              caption: 'Refugio privado con ventilación cruzada, tonos serenos e iluminación natural.',
            },
            bano: {
              title: 'Baño Privado',
              caption: 'Acabados contemporáneos en piedra natural, grifería minimalista y gran amplitud.',
            },
          },
          plans: {
            clean: 'Planta Arquitectónica',
            sheet: 'Lámina Editorial',
          },
        },
        tipoA2: {
          code: '02 / 03',
          name: 'Vivienda Tipo A2',
          levels: '2 Plantas',
          tagline: 'Doble altura espacial, mezzanine de descanso y vistas elevadas.',
          summary: 'Evolución en dos niveles con cuatro alcobas con baño privado, comedor a doble altura, sala de TV en mezzanine, balcones panorámicos y patio interior.',
          specs: [
            '2 Plantas',
            '4 Alcobas con baño privado',
            'Sala TV mezzanine',
            'Balcón panorámico',
            'Patio interior & Parqueo',
          ],
          program: [
            '4 alcobas completas con baño privado (3 en 1° nivel + 1 suite en 2° nivel)',
            'Comedor a doble altura con escalera escultórica',
            'Sala de TV y estar familiar en mezzanine',
            'Doble balcón privado con vista al entorno arbóreo',
            'Patio interior social, cocina abierta y zona de labores',
            'Zona de parqueo doble con pérgola arquitectónica',
          ],
          photos: {
            fachada: {
              title: 'Fachada de Dos Plantas',
              caption: 'Volumen superior acristalado con balcón panorámico sobre pérgola en madera.',
            },
            dobleAltura: {
              title: 'Comedor Doble Altura y Escalera',
              caption: 'Espacialidad vertical que multiplica la entrada de luz natural y frescura.',
            },
            mezzanineTv: {
              title: 'Sala de TV en Mezzanine',
              caption: 'Estar íntimo elevado que conecta la suite del segundo nivel con los balcones.',
            },
            habitacion: {
              title: 'Suite Residencial',
              caption: 'Habitación amplia concebida para el descanso silencioso y la frescura caribeña.',
            },
            bano: {
              title: 'Baño de Suite',
              caption: 'Diseño limpio con ducha amplia, texturas neutras y ventilación natural.',
            },
          },
          plans: {
            level1: 'Nivel 1 · Planta Baja',
            level2: 'Nivel 2 · Mezzanine',
            sheet: 'Lámina 2 Niveles',
          },
        },
        tipoB: {
          code: '03 / 03',
          name: 'Vivienda Tipo B',
          levels: '1 Planta',
          tagline: 'Eficiencia arquitectónica, frescura y confort esencial en un nivel.',
          summary: 'Residencia contemporánea de una planta con dos alcobas, baños completos, sala de TV, cocina integrada, zona de labores y parqueo privado.',
          specs: [
            '1 Planta',
            '2 Alcobas',
            'W.C. completos',
            'Sala TV & Comedor',
            'Cocina, Labores & Parqueo',
          ],
          program: [
            '2 alcobas confortables con iluminación y ventilación natural',
            '2 baños completos (W.C.) de distribución práctica',
            'Sala social, sala de TV y comedor en eje continuo',
            'Cocina abierta con barra y área de labores independiente',
            'Zona de parqueo privada cubierta integrada a fachada',
          ],
          photos: {
            fachada: {
              title: 'Fachada Principal',
              caption: 'Líneas contemporáneas puras con acceso cubierto y vegetación tropical.',
            },
            comedorSala: {
              title: 'Comedor y Sala',
              caption: 'Ambiente social cálido con paleta neutra, maderas claras y textiles naturales.',
            },
            cocinaComedor: {
              title: 'Cocina y Comedor',
              caption: 'Diseño funcional de cocina abierta conectado directamente a la zona social.',
            },
            habitacion: {
              title: 'Alcoba Confortable',
              caption: 'Espacio luminoso en paleta neutra con carpintería cálida y calma campestre.',
            },
            bano: {
              title: 'Baño Completo',
              caption: 'Distribución práctica con revestimientos sobrios y detalles arquitectónicos finos.',
            },
          },
          plans: {
            clean: 'Planta Arquitectónica',
            sheet: 'Lámina Editorial',
          },
        },
      },
    },
    contacto: {
      eyebrow: 'Atención Directa & Sala de Ventas',
      titleLines: ['Conversaciones sin prisa,', 'información clara'],
      lead: 'Comuníquese directamente con nuestra Dirección Comercial para coordinar visitas al proyecto, conocer disponibilidad por etapas y recibir asesoría personalizada sobre El Doral San Antero.',
      blocks: {
        location: {
          index: '01',
          title: 'Ubicación del Proyecto',
          primary: 'Corredor Vial San Antero — Coveñas (Ruta 90), Córdoba, Colombia.',
          secondary: 'A 2,5 km del Parque Principal de San Antero y a 10 minutos de Playa Blanca y Punta Bolívar.',
          note: 'Recorridos guiados presenciales y asesoría en sitio con agenda directa.',
        },
        hours: {
          index: '02',
          title: 'Horarios de Sala de Ventas',
          rows: [
            { label: 'Lunes a viernes', value: '8:00 a.m. – 4:00 p.m.' },
            { label: 'Sábados', value: '9:00 a.m. – 1:00 p.m.' },
          ],
          note: 'Domingos y festivos: atención personalizada mediante cita previa.',
        },
        lines: {
          index: '03',
          title: 'Dirección Comercial',
          advisorRole: 'Contacto Directo · Dirección Comercial',
          advisorName: 'Gina Bustillo',
          phoneLabel: 'Teléfono / WhatsApp',
          phoneDisplay: '316 403 3242',
          phoneHref: 'tel:+573164033242',
          whatsappHref: 'https://wa.me/573164033242',
          whatsappCta: 'Escribir por WhatsApp',
          emailLabel: 'Correo electrónico',
          emailDisplay: 'arq.ginabustillo@gmail.com',
          emailHref: 'mailto:arq.ginabustillo@gmail.com',
          note: 'Respuesta directa para inversionistas, familias y aliados comerciales.',
        },
        dossier: {
          index: '04',
          title: 'Dossier Ejecutivo PDF',
          description: 'Brochure arquitectónico completo con memoria del masterplan, área comercial, especificaciones técnicas de tipologías Tipo A, Tipo A2 y Tipo B, y anexos del proyecto.',
          downloadReadyCta: 'Descargar Dossier PDF',
          preparingCta: 'Dossier PDF en preparación',
          preparingNote: 'Vinculado automáticamente a public/assets/docs/.',
          preparingToast: 'Al cargar el archivo PDF en public/assets/docs/, la descarga directa se activará automáticamente.',
        },
      },
      colophon: {
        disclaimer: 'Las imágenes, renders arquitectónicos y planos presentados son representaciones artísticas ilustrativas y pueden estar sujetos a ajustes técnicos o de diseño durante el desarrollo definitivo.',
        backToOverview: 'Volver a Vista General',
      },
    },
  },
  en: {
    brand: {
      name: 'El Doral San Antero',
      subtitle: 'Country & Beach Club',
      region: 'San Antero · Córdoba · Colombian Caribbean',
      preloaderLine: 'Country & Beach Club · San Antero',
    },
    nav: {
      vista: 'Overview',
      lotes: 'Lots',
      interiores: 'Interiors',
      contacto: 'Contact',
      ariaMain: 'Main navigation',
      skipToContent: 'Skip to main content',
    },
    telemetry: {
      scroll: 'Explore',
      chapters: ['Cover', 'Master Aerial', 'Figures', 'Commercial', 'Masterplan', 'Location', 'Amenities'],
    },
    vista: {
      hero: {
        eyebrow: 'San Antero · Colombian Caribbean',
        headlineLines: ['El Doral', 'San Antero'],
        tagline: 'Country & Beach Club · Fourteen hectares of serene coastal architecture ten minutes from the sea.',
        scrollCue: 'Scroll to explore',
        exploreResidences: 'Explore Interiors',
      },
      manifesto: {
        eyebrow: 'Low-Density Architecture',
        lines: [
          'A countryside sanctuary shaped',
          'by the unhurried rhythm of breeze',
          'and Caribbean greenery.',
        ],
        body: 'El Doral San Antero brings together 147 lots and contemporary residences across tree-lined avenues, tranquil pools, and a private social club crafted for year-round coastal living—just minutes from the beaches of the Gulf of Morrosquillo.',
        aerialEyebrow: '3D Architectural Implant',
        aerialTitle: 'Urbanism open to the landscape',
        aerialCaption: 'Shaded boulevards, generous setbacks, and a social heart anchored by the main pool and woven-palm bohío.',
        aerialGalleryLabel: 'Aerial perspectives of the estate',
        aerialViews: [
          {
            id: 'clubCore',
            label: 'Social Core',
            caption: 'Shaded boulevards, generous setbacks, and a social heart anchored by the main pool and woven-palm bohío.',
          },
          {
            id: 'panoramicRoute90',
            label: 'Route 90 Overview',
            caption: 'Full 14-hectare overview uniting the residential estate with the Route 90 commercial frontage.',
          },
          {
            id: 'eastSports',
            label: 'Eastern Axis',
            caption: 'Eastern aerial perspective framing the sports court, timber playground, and residential avenues.',
          },
          {
            id: 'westClub',
            label: 'Western View',
            caption: 'Orderly 147-lot layout with generous green setbacks blending seamlessly into native woodland.',
          },
        ],
      },
      stats: {
        eyebrow: 'Project Scale',
        items: [
          {
            value: 14,
            suffix: '',
            label: 'Hectares',
            detail: 'Countryside estate framed by native woodland',
          },
          {
            value: 147,
            suffix: '',
            label: 'Lots / Units',
            detail: 'Low-density phased residential masterplan',
          },
          {
            value: 400,
            suffix: ' m²',
            label: 'Area from',
            detail: 'Generous footprints built for indoor-outdoor living',
          },
          {
            value: 10,
            suffix: ' min',
            label: 'to Playa Blanca / Bolívar',
            detail: 'Direct access along the coastal corridor',
          },
        ],
      },
      commercial: {
        eyebrow: 'Commercial Frontage & Appreciation',
        titleLines: ['Commercial Plaza &', 'Service Station'],
        lead: 'A high-visibility convenience hub directly fronting the main arterial highway that strengthens long-term property appreciation while serving residents, guests, and coastal travelers heading to the Gulf of Morrosquillo.',
        corridorTag: 'Direct Frontage along National Route 90',
        captionEyebrow: 'Appreciation Catalyst',
        captionTitle: 'Everyday service without leaving the estate',
        captionBody: 'Strategically positioned along the independent highway frontage to preserve private residential tranquility inside the club while driving daily convenience and patrimonial value.',
        features: [
          {
            id: 'station',
            index: '01',
            title: 'Service Station',
            detail: 'Modern refueling infrastructure and continuous roadside assistance on the main frontage.',
          },
          {
            id: 'retail',
            index: '02',
            title: 'Architectural Retail Spaces',
            detail: 'Contemporary promenade for cafés, dining, and curated convenience storefronts.',
          },
          {
            id: 'parking',
            index: '03',
            title: 'Integrated Parking Bays',
            detail: 'Generous, easily accessible parking courts framed by shaded coastal landscaping.',
          },
          {
            id: 'route90',
            index: '04',
            title: 'Direct Access on Route 90',
            detail: 'Immediate entry off the high-growth San Antero — Coveñas coastal corridor.',
          },
        ],
      },
      masterplan: {
        eyebrow: 'Interactive Masterplan',
        titleLines: ['Every zone plotted', 'with bioclimatic intent'],
        lead: 'Explore the top-down masterplan of the estate. Click or hover over the pulsing markers to inspect the clubhouse, recreation zones, residential phases, and future reserve.',
        hint: 'Click or hover any pin to explore',
        exploreCue: 'Tap a pin to explore',
        layersLabel: 'Masterplan Layers',
        layers: {
          base: 'Site Plan',
          stages: 'Stages 1–4',
        },
        filters: {
          all: 'Full Estate',
          club: 'Club & Amenities',
          stages: 'Stages 1–4',
          access: 'Access & Expansion',
        },
        pins: {
          porteria: {
            title: 'Monumental Gatehouse',
            categoryLabel: 'Access & Security',
            description: 'Architectural stone and tropical-timber entrance pavilion with 24/7 vehicular and pedestrian control.',
            highlight: 'Main northern entrance',
          },
          salon: {
            title: 'Social Clubhouse',
            categoryLabel: 'Social Club',
            description: 'Contemporary pavilion featuring woven-cane ceilings, open-air lounges, terrace decks, and guest parking.',
            highlight: 'Cross-ventilated social pavilion',
          },
          piscina: {
            title: 'Pool & Bohío',
            categoryLabel: 'Social Club',
            description: 'Central swimming pool with timber loungers, umbrellas, and a grand thatched bohío for gatherings.',
            highlight: 'Social centerpiece of the club',
          },
          parque: {
            title: 'Children’s Playground',
            categoryLabel: 'Family Recreation',
            description: 'Natural timber play structures shaded by palms in a safe landscaped clearing.',
            highlight: 'Directly linked to the bohío',
          },
          deportiva: {
            title: 'Sports Zone',
            categoryLabel: 'Wellness & Sports',
            description: 'Multi-sport court and open-air athletic grounds nestled beside native foliage.',
            highlight: 'Northeastern active edge',
          },
          etapa1: {
            title: 'Stage 1',
            categoryLabel: 'Residential Sector',
            description: 'Primary residential blocks steps away from the Social Clubhouse, pool deck, and palm-lined central avenue.',
            highlight: 'Immediate proximity to the Club',
          },
          etapa2: {
            title: 'Stage 2',
            categoryLabel: 'Residential Sector',
            description: 'Northeastern residential rows bordering the sports zone and perimeter woodland.',
            highlight: 'Northeastern green edge',
          },
          etapa3: {
            title: 'Stage 3',
            categoryLabel: 'Residential Sector',
            description: 'Southeastern residential sector with swift connection to the highway access and convenience plaza.',
            highlight: 'Direct arterial connectivity',
          },
          etapa4: {
            title: 'Stage 4',
            categoryLabel: 'Residential Sector',
            description: 'Quiet western residential lanes offering enhanced privacy adjacent to the green reserve.',
            highlight: 'Quiet western privacy',
          },
          expansion: {
            title: 'Future Expansion Zone',
            categoryLabel: 'Strategic Reserve',
            description: 'Dedicated green reserve safeguarded for thoughtful future growth and long-term appreciation.',
            highlight: 'Long-term estate reserve',
          },
          estacion: {
            title: 'Service Station & Commercial Plaza',
            categoryLabel: 'Frontage Services',
            description: 'Integrated Route 90 convenience station with architectural retail spaces and generous parking.',
            highlight: 'Direct Route 90 frontage',
          },
        },
      },
      location: {
        eyebrow: 'Location & Coastal Connectivity',
        titleLines: ['Minutes from the shore,', 'sheltered in nature'],
        lead: 'Positioned on the San Antero — Coveñas corridor (Route 90), 2.5 km from San Antero’s main square, connecting directly north to Punta Bolívar, northwest to Playa Blanca, and northeast to Coveñas.',
        originLabel: 'El Doral San Antero',
        distanceBadge: '2.5 km from San Antero Main Park · Route 90',
        ringsLabel: 'Driving radius rings: 5, 10, and 15 minutes',
        routes: [
          {
            id: 'san-antero',
            name: 'San Antero Main Park',
            metric: '2.5 km',
            subtitle: 'Southwest · Town center',
            detail: 'Under 5 minutes along Route 90 to municipal essentials.',
          },
          {
            id: 'playa-bolivar',
            name: 'Playa Bolívar / Punta Bolívar',
            metric: 'North',
            subtitle: 'Northern peninsula tip · ~10 min',
            detail: 'Direct northbound drive to the coastal headland and open sea.',
          },
          {
            id: 'playa-blanca',
            name: 'Playa Blanca',
            metric: '10 min',
            subtitle: 'Northwest · Calm bay',
            detail: 'Quick link to the serene northwestern bay shoreline.',
          },
          {
            id: 'covenas',
            name: 'Coveñas',
            metric: '15 min',
            subtitle: 'Northeast · Nautical hub',
            detail: 'Seamless drive northeast along the coastal highway.',
          },
        ],
        serviceNoteTitle: 'Direct Route 90 Frontage',
        serviceNoteBody: 'Strategic connectivity linking San Antero with the premier beaches of the Gulf of Morrosquillo.',
      },
      amenities: {
        eyebrow: 'Club Life & Landscape',
        titleLines: ['Spaces crafted to extend', 'the warmth of every day'],
        lead: 'Honest coastal materials—natural stone, warm timber, woven cane, and native palms—compose an amenity collection balancing social warmth with countryside stillness.',
        editorialItems: {
          piscina: {
            index: '01',
            eyebrow: 'Water & Shade',
            title: 'Main Pool & Thatched Bohío',
            body: 'A generous water court framed by timber daybeds, royal palms, and a grand woven-palm bohío engineered for natural coastal airflow.',
            secondaryCaption: 'Sun deck perspective, water reflections, and shaded lounge areas.',
          },
          salon: {
            index: '02',
            eyebrow: 'Gathering & Craft',
            title: 'Indoor & Outdoor Social Clubhouse',
            body: 'Woven-cane soffits, hand-laid stone walls, and floor-to-ceiling glazing open the lounge terraces straight toward the pool and tropical gardens.',
            secondaryCaption: 'Exterior elevation of the social pavilion and arrival court.',
          },
          parque: {
            index: '03',
            eyebrow: 'Play in Nature',
            title: 'Natural Timber Playground',
            body: 'Organic timber climbing circuits and shaded soft grounds designed under the palm canopy within easy sightlines of the family bohío.',
          },
          porteria: {
            index: '04',
            eyebrow: 'Arrival & Peace of Mind',
            title: 'Gateway to the life of your dreams',
            body: 'Textured natural stone walls, floating timber canopy, and round-the-clock access control frame every arrival into the club.',
          },
        },
        openAirEyebrow: 'Open-Air Complementary Amenities',
        openAirTitle: 'Active nature across the grounds',
        noRenderItems: [
          {
            id: 'bbq',
            index: '05',
            title: 'BBQ Zone',
            description: 'Open-air culinary stations integrated into the landscape for effortless family grilling and evening gatherings.',
            tag: 'Culinary Gathering',
          },
          {
            id: 'picnic',
            index: '06',
            title: 'Picnic Lawn',
            description: 'Shaded green clearings beneath native canopies dedicated to slow afternoons and outdoor leisure.',
            tag: 'Green Reserve',
          },
          {
            id: 'deportiva',
            index: '07',
            title: 'Sports Zone',
            description: 'Multi-sport court and open-air athletic strip positioned along the northeastern edge of the masterplan.',
            tag: 'Active Wellness',
          },
        ],
        nextPortalEyebrow: 'Next Chapter',
        nextPortalTitle: 'Step inside our three architectural residence typologies',
        nextPortalCta: 'Explore Interiors',
      },
    },
    lotes: {
      eyebrow: 'Master Lot Schedule',
      titleLines: ['147 lots arranged', 'across 13 blocks (A–M)'],
      lead: 'Inspect the numbered top-down plan with interactive zoom, filter by block, and review the exact lot area transcribed from the official masterplan schedule.',
      map: {
        eyebrow: 'Numbered Top-Down Plan',
        title: 'Location of lots 1 to 147',
        zoomIn: 'Zoom in',
        zoomOut: 'Zoom out',
        zoomReset: 'Reset',
        panHint: 'Use zoom controls or double-click to zoom · Drag to pan across the plan',
      },
      controls: {
        searchPlaceholder: 'Search lot (e.g. 45)',
        searchLabel: 'Search by lot number',
        clearSearch: 'Clear search',
        allBlocks: 'All',
        blockPrefix: 'Blk.',
        blockLabel: 'Block',
      },
      summary: {
        allTitle: 'All blocks (A–M)',
        lotsLabel: 'Lots',
        totalAreaLabel: 'Total area in plan',
        rangeLabel: 'Area range',
        planNote: 'Total area per block is transcribed from the masterplan schedule.',
        showingCount: 'Showing',
      },
      table: {
        lotCol: 'Lot',
        blockCol: 'Block',
        blockAndLotCol: 'Block & Lot',
        areaCol: 'Area',
        referenceCol: 'Location / Reference',
        referenceValue: 'Country Estate · San Antero',
        showMoreCta: 'Show more lots',
        remainingSuffix: 'remaining',
        emptyTitle: 'No lots match this filter',
        emptyBody: 'That lot number was not found within the selected block.',
        showAllBlocksCta: 'Search across all blocks',
      },
      floatingCard: {
        lotLabel: 'Lot',
        blockLabel: 'Block',
        areaLabel: 'Area',
      },
      cta: {
        eyebrow: 'Availability Advisory',
        title: 'Interested in a specific lot or block?',
        contactButton: 'Go to Contact',
        interiorsButton: 'View Interiors',
      },
    },
    interiores: {
      eyebrow: 'Residential Collection',
      title: 'Interior Architecture',
      subtitle: 'Swipe through the architectural deck to compare each typology, then step inside for a full-screen interior gallery and zoomable floorplan.',
      dragHint: 'Drag the card or use arrows',
      prev: 'Previous',
      next: 'Next',
      enterCta: 'Step Inside',
      enteringLabel: 'Entering residence',
      backToDeck: 'Back to typologies',
      tabs: {
        gallery: 'Interior Gallery',
        floorplan: 'Floorplan',
      },
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      zoomReset: 'Reset',
      zoomHint: 'Scroll wheel or use controls to zoom · Drag to pan across the plan',
      programTitle: 'Architectural Program',
      planUnavailableTitle: 'Floorplan in preparation',
      planUnavailableBody: 'The technical drawing for this residence will be linked shortly.',
      swipeTip: 'Swipe or use ← → arrow keys',
      residences: {
        tipoA: {
          code: '01 / 03',
          name: 'Residence Type A',
          levels: '1 Story',
          tagline: 'Single-level living unfolding onto an interior courtyard and private pool.',
          summary: 'A single-story residence uniting three en-suite bedrooms, a central courtyard, open social living, and a covered terrace with pool.',
          specs: [
            '1 Story',
            '3 En-suite Bedrooms',
            'Interior Courtyard',
            'Outdoor Lounge / Pool',
            'Private Parking',
          ],
          program: [
            '3 independent bedrooms each with private bathroom (W.C.)',
            'Cross-ventilated open living and dining salon',
            'Integrated island kitchen and utility laundry room',
            'Central interior courtyard bringing light and breeze indoors',
            'Covered outdoor lounge opening toward a private pool deck',
            'Double parking bay with direct architectural entry',
          ],
          photos: {
            fachada: {
              title: 'Main Facade',
              caption: 'Sand-toned contemporary volumes with timber pergola and bioclimatic breeze blocks.',
            },
            cocinaComedor: {
              title: 'Kitchen & Dining',
              caption: 'Sunlit culinary space with warm millwork opening seamlessly to the courtyard.',
            },
            salaExterna: {
              title: 'Outdoor Lounge & Terrace',
              caption: 'Fluid indoor-outdoor threshold sheltered beneath warm architectural eaves.',
            },
            terrazaPiscina: {
              title: 'Pool Terrace',
              caption: 'Private leisure water court framed by lush coastal landscaping.',
            },
            habitacion: {
              title: 'Primary Bedroom',
              caption: 'Private retreat with cross-ventilation, serene tones, and soft daylight.',
            },
            bano: {
              title: 'Private Bathroom',
              caption: 'Contemporary finishes in natural stone, minimalist fixtures, and spacious proportions.',
            },
          },
          plans: {
            clean: 'Architectural Floorplan',
            sheet: 'Editorial Sheet',
          },
        },
        tipoA2: {
          code: '02 / 03',
          name: 'Residence Type A2',
          levels: '2 Stories',
          tagline: 'Double-height spatial drama, mezzanine lounge, and elevated balconies.',
          summary: 'A two-story architectural expansion offering four en-suite bedrooms, a double-height dining hall, mezzanine TV lounge, balconies, and courtyard.',
          specs: [
            '2 Stories',
            '4 En-suite Bedrooms',
            'Mezzanine TV Lounge',
            'Panoramic Balcony',
            'Courtyard & Parking',
          ],
          program: [
            '4 full en-suite bedrooms (3 on ground level + 1 private upper suite)',
            'Double-height dining gallery with sculptural staircase',
            'Elevated mezzanine TV salon and family lounge',
            'Dual private balconies overlooking tropical tree canopies',
            'Interior social courtyard, open kitchen, and utility area',
            'Double shaded parking bay integrated into facade',
          ],
          photos: {
            fachada: {
              title: 'Two-Story Facade',
              caption: 'Glazed upper volume with panoramic balcony crowning the timber pergola.',
            },
            dobleAltura: {
              title: 'Double-Height Dining & Staircase',
              caption: 'Vertical spaciousness amplifying daylight and natural coastal airflow.',
            },
            mezzanineTv: {
              title: 'Mezzanine TV Lounge',
              caption: 'Elevated family sanctuary linking the upper suite to the open balconies.',
            },
            habitacion: {
              title: 'Residential Suite',
              caption: 'Generous bedroom crafted for quiet rest and refreshing Caribbean airflow.',
            },
            bano: {
              title: 'Suite Bathroom',
              caption: 'Clean architectural lines with walk-in shower, neutral textures, and natural light.',
            },
          },
          plans: {
            level1: 'Level 1 · Ground Floor',
            level2: 'Level 2 · Mezzanine',
            sheet: 'Full 2-Level Sheet',
          },
        },
        tipoB: {
          code: '03 / 03',
          name: 'Residence Type B',
          levels: '1 Story',
          tagline: 'Architectural clarity, coastal ease, and refined single-level comfort.',
          summary: 'A smart single-story residence featuring two bedrooms, full bathrooms, TV lounge, integrated kitchen, utility area, and private covered parking.',
          specs: [
            '1 Story',
            '2 Bedrooms',
            'Full Bathrooms',
            'TV Lounge & Dining',
            'Kitchen, Utility & Parking',
          ],
          program: [
            '2 serene bedrooms filled with natural light and airflow',
            '2 well-appointed bathrooms (W.C.)',
            'Continuous living, TV lounge, and dining salon',
            'Open kitchen with breakfast bar and separate utility room',
            'Private covered parking seamlessly framed in the facade',
          ],
          photos: {
            fachada: {
              title: 'Main Facade',
              caption: 'Clean minimalist framing with sheltered arrival bay and tropical flora.',
            },
            comedorSala: {
              title: 'Living & Dining Salon',
              caption: 'Warm neutral palette of limestone tones, light timber, and natural weaves.',
            },
            cocinaComedor: {
              title: 'Kitchen & Dining',
              caption: 'Efficient open kitchen seamlessly integrated with the social dining space.',
            },
            habitacion: {
              title: 'Serene Bedroom',
              caption: 'Bright interior in neutral tones with warm millwork and countryside calm.',
            },
            bano: {
              title: 'Full Bathroom',
              caption: 'Thoughtful layout with restrained surfaces and refined architectural detailing.',
            },
          },
          plans: {
            clean: 'Architectural Floorplan',
            sheet: 'Editorial Sheet',
          },
        },
      },
    },
    contacto: {
      eyebrow: 'Direct Advisory & Sales Pavilion',
      titleLines: ['Unhurried conversations,', 'clear guidance'],
      lead: 'Connect directly with our Commercial Director to schedule an on-site visit, review phase availability, and receive personalized advisory on El Doral San Antero.',
      blocks: {
        location: {
          index: '01',
          title: 'Project Location',
          primary: 'San Antero — Coveñas Coastal Corridor (Route 90), Córdoba, Colombia.',
          secondary: '2.5 km from San Antero Main Park and 10 minutes from Playa Blanca and Punta Bolívar.',
          note: 'Guided on-site visits and private architectural walkthroughs available by appointment.',
        },
        hours: {
          index: '02',
          title: 'Sales Pavilion Hours',
          rows: [
            { label: 'Monday to Friday', value: '8:00 a.m. – 4:00 p.m.' },
            { label: 'Saturdays', value: '9:00 a.m. – 1:00 p.m.' },
          ],
          note: 'Sundays & holidays: private appointments coordinated directly.',
        },
        lines: {
          index: '03',
          title: 'Commercial Direction',
          advisorRole: 'Direct Contact · Commercial Director',
          advisorName: 'Gina Bustillo',
          phoneLabel: 'Phone / WhatsApp',
          phoneDisplay: '316 403 3242',
          phoneHref: 'tel:+573164033242',
          whatsappHref: 'https://wa.me/573164033242',
          whatsappCta: 'Chat on WhatsApp',
          emailLabel: 'Email',
          emailDisplay: 'arq.ginabustillo@gmail.com',
          emailHref: 'mailto:arq.ginabustillo@gmail.com',
          note: 'Direct personalized guidance for investors, families, and commercial partners.',
        },
        dossier: {
          index: '04',
          title: 'Executive Dossier PDF',
          description: 'Complete architectural brochure covering the masterplan, commercial frontage, technical specifications for Type A, Type A2, and Type B residences, and project details.',
          downloadReadyCta: 'Download Executive Dossier (PDF)',
          preparingCta: 'Executive PDF in preparation',
          preparingNote: 'Automatically linked to public/assets/docs/.',
          preparingToast: 'Once a PDF file is placed in public/assets/docs/, the direct download activates automatically.',
        },
      },
      colophon: {
        disclaimer: 'Architectural images, renderings, and floorplans shown are illustrative artistic representations subject to technical or design refinements during final development.',
        backToOverview: 'Return to Overview',
      },
    },
  },
};
