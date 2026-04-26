
const resources = {
  en: {
    nav: {
      explore: "Explore",
      top: "Top",
      profile: "My Profile",
      trending: "Trending",
      new: "New"
    },
    ageVerification: {
      title: "Age Verification",
      description: "This application may contain adult content. To continue, you must confirm that you are over 18 years old.",
      accept_button: "I am over 18 years old"
    },
    explore: {
      search_placeholder: "Search keywords, categories, bots...",
      vip_showcase: "VIP Showcase",
      filters: {
        title: "Filters",
        clear: "Clear",
        all_categories: "ALL",
        all_languages: "All"
      },
      empty_feed: {
        title: "Empty Feed",
        desc: "The feed is empty right now. Share your links!"
      },
      no_results: {
        title: "No results",
        desc: "We did not find matches for \"{{query}}\" in {{mode}}"
      },
      no_content: {
        title: "No content",
        desc: "There are no links in {{category}} {{language}} yet. Be the first!"
      },
      connection_lost: {
        title: "Connection Lost",
        desc: "We couldn't reach the matrix. Try again in a moment."
      },
      syncing: "Syncing Network"
    },
    ranking: {
      title: "Global Ranking",
      top_likes: "Top Likes",
      top_views: "Top Views"
    },
    profile: {
      nuevo: "New",
      cerrar: "Close",
      view_profile_btn: "VIEW PROFILE",
      add_form: {
        url: "URL",
        url_placeholder: "https://...",
        url_help: "Paste your Telegram link, Channel, Bot or external Web.",
        title: "Title",
        title_placeholder: "Title...",
        category: "Category",
        description: "Descr.",
        description_placeholder: "Brief description (optional)",
        publish: "Publish",
        confirm_registration: "Confirm Registration",
        save_changes: "Save Changes",
        saving: "Saving...",
        display_name_label: "Display Name (Public)",
        id_slug_label: "ID (Slug)",
        telegram_user_label: "Telegram (@user)",
        bio_label: "Biography",
        placeholder_display_name: "Ex: My VIP Channel",
        placeholder_slug: "username",
        placeholder_telegram: "username (without @)",
        edit_btn: "Edit",
        save_btn: "Save"
      },
      onboarding: {
        title: "Measure your impact",
        desc: "Detailed statistics of clicks and views."
      },
      user_info: {
        contact_support: "Support",
        contact_label: "Contact",
        join_group: "Join group",
        members: "members",
        share_profile: "Share",
        share_text: "Check out my links at @{{slug}}"
      },
      dashboard: {
        balance: "Balance",
        stars: "Stars",
        views: "Views",
        likes: "Likes",
        links: "Links",
        manage_subscription: "Manage Auth"
      },
      links: {
        title: "Published Links",
        no_links: "No public links",
        no_saved: "You have not saved any links yet.",
        edit: "Edit",
        delete: "Delete",
        confirm_delete: "Are you sure?",
        delete_error: "Could not delete link. Please try again."
      },
      tabs: {
        my_links: "MY LINKS",
        saved: "SAVED"
      }
    },
    paymentModal: {
      title: "Upgrade Plan",
      subtitle: "Choose your profile level",
      current_plan: "Your current plan",
      generating_invoice: "Generating invoice...",
      upgrade_now: "Upgrade now",
      one_time_payment: "One-time payment (30 days)",
      stars_info: "Payments are made through Telegram Stars. 1 Star equals approximately 0.02 USD. You will receive a confirmation message from the bot once payment is complete.",
      error_invoice: "Error generating invoice. Please try again.",
      plans: {
        pro: {
          description: "Ideal for growing creators",
          features: [
            "Up to 50 links",
            "Analytics for 90 days",
            "All lock types (Pass, Pay)",
            "Score Boost x1.2"
          ]
        },
        business: {
          description: "For professional profiles and brands",
          features: [
            "Up to 500 links",
            "Analytics for 365 days",
            "Custom domain (Coming soon)",
            "Score Boost x1.5"
          ]
        }
      }
    },
    publicProfile: {
      loading: "Loading Links",
      not_found: "Profile not found",
      not_found_desc: "This user does not exist or has deactivated their public profile.",
      back_home: "Back to Home",
      contact: "Contact"
    },
    pulse: {
      community: "Community",
      subtitle: "Real-time activity",
      empty: "Everything is quiet for now...",
      view_more: "View more",
      update_info: "Updating every {{interval}} sec",
      time: {
        just_now: "just now",
        minutes: "{{count}}m ago",
        hours: "{{count}}h ago"
      }
    },
    redirect: {
      opened_title: "Link Opened!",
      opened_desc: "You can now view the content in your browser or Telegram.",
      back_to_app: "Back to App",
      preparing: "Preparing your link...",
      fetch_error: "Failed to fetch redirect info.",
      go_back: "Go Back",
      ad_notice: {
        title: "Preparing your link...",
        msg: "To offer this content for free, we need you to watch 2 short ads (less than 10 seconds).",
        thanks: "Thanks for supporting the community! 💙",
        destination: "Destination",
        continue_btn: "Continue and watch ads",
        cancel_btn: "Cancel and go back",
        tip: "Tip: If the link doesn't load, make sure to enable 'External Browser' in Telegram settings.",
        upsell_title: "Want direct access?",
        upsell_desc: "Become VIP and skip all ads."
      },
      safelink: {
        title: "Safe Redirect",
        desc: "Link verified by TGLinktree Social Service"
      },
      almost_there: "Almost there!",
      redirecting_to: "You are being redirected to:",
      continue_to_link: "Continue to Link",
      wait_s: "Wait {{count}}s"
    },
    linkCard: {
      by: "by",
      anonymous: "Anonymous",
      promoted: "Promoted",
      featured: "Featured"
    },
    categories: {
      "Educación": "Education",
      "Tecnología": "Technology",
      "Entretenimiento": "Entertainment",
      "Finanzas": "Finance",
      "Salud": "Health",
      "Arte": "Art",
      "Adultos": "Adult",
      "Otros": "Other",
      "ALL": "All"
    }
  },
  es: {
    nav: {
      explore: "Explorar",
      top: "Top",
      profile: "Mi Perfil",
      trending: "Tendencia",
      new: "Reciente"
    },
    ageVerification: {
      title: "Verificación de Edad",
      description: "Esta aplicación puede contener contenido para adultos. Para continuar, debes confirmar que eres mayor de 18 años.",
      accept_button: "Soy mayor de 18 años"
    },
    explore: {
      search_placeholder: "Busca palabras clave, bots...",
      vip_showcase: "Vitrina VIP",
      filters: {
        title: "Filtros",
        clear: "Limpiar",
        all_categories: "TODOS",
        all_languages: "Todos"
      },
      empty_feed: {
        title: "Feed vacío",
        desc: "El feed está vacío en este momento. ¡Comparte tus enlaces!"
      },
      no_results: {
        title: "No resultados",
        desc: "No encontramos coincidencias para \"{{query}}\" en {{mode}}"
      },
      no_content: {
        title: "Sin contenido",
        desc: "No hay enlaces en {{category}} {{language}} todavía. ¡Sé el primero!"
      },
      connection_lost: {
        title: "Conexión Perdida",
        desc: "No pudimos alcanzar la matrix. Intenta de nuevo en un momento."
      },
      syncing: "Sincronizando"
    },
    ranking: {
      title: "Clasificación Global",
      top_likes: "Top Likes",
      top_views: "Top Vistas"
    },
    profile: {
      nuevo: "Nuevo",
      cerrar: "Cerrar",
      view_profile_btn: "VER PERFIL",
      add_form: {
        url: "URL",
        url_placeholder: "https://...",
        url_help: "Pega tu enlace de Telegram, Canal, Bot o Web externa.",
        title: "Título",
        title_placeholder: "Título...",
        category: "Categoría",
        description: "Descr.",
        description_placeholder: "Descripción breve (opcional)",
        publish: "Publicar",
        confirm_registration: "Confirmar Registro",
        save_changes: "Guardar Cambios",
        saving: "Guardando...",
        display_name_label: "Nombre Público",
        id_slug_label: "ID (Slug)",
        telegram_user_label: "Telegram (@usuario)",
        bio_label: "Biografía",
        placeholder_display_name: "Ej: Mi Canal VIP",
        placeholder_slug: "usuario",
        placeholder_telegram: "usuario (sin @)",
        edit_btn: "Editar",
        save_btn: "Guardar"
      },
      onboarding: {
        title: "Mide tu impacto",
        desc: "Estadísticas detalladas de clics y visitas."
      },
      user_info: {
        contact_support: "Soporte",
        contact_label: "Contactar",
        join_group: "Unirse al grupo",
        members: "miembros",
        share_profile: "Compartir",
        share_text: "Mira mis links en @{{slug}}"
      },
      dashboard: {
        balance: "Balance",
        stars: "Estrellas",
        views: "Vistas",
        likes: "Likes",
        links: "Links",
        manage_subscription: "Gestionar Pago"
      },
      links: {
        title: "Enlaces Publicados",
        no_links: "No hay links públicos",
        no_saved: "No has guardado ningún enlace todavía.",
        edit: "Editar",
        delete: "Borrar",
        confirm_delete: "¿Seguro?",
        delete_error: "No se pudo eliminar el enlace. Por favor, intenta de nuevo."
      },
      tabs: {
        my_links: "MIS ENLACES",
        saved: "GUARDADOS"
      }
    },
    paymentModal: {
      title: "Mejorar Plan",
      subtitle: "Elige el nivel de tu perfil",
      current_plan: "Tu plan actual",
      generating_invoice: "Generando invoice...",
      upgrade_now: "Upgrade ahora",
      one_time_payment: "Pago único (30 días)",
      stars_info: "Los pagos se realizan a través de Telegram Stars. 1 Star equivale aproximadamente a 0.02 USD. Recibirás un mensaje de confirmación del bot una vez completado el pago.",
      error_invoice: "Error al generar la factura. Inténtalo de nuevo.",
      plans: {
        pro: {
          description: "Ideal para creadores en crecimiento",
          features: [
            "Hasta 50 enlaces",
            "Analíticas por 90 días",
            "Todos los tipos de bloqueo (Pass, Pay)",
            "Score Boost x1.2"
          ]
        },
        business: {
          description: "Para perfiles profesionales y marcas",
          features: [
            "Hasta 500 enlaces",
            "Analíticas por 365 días",
            "Dominio personalizado (Próximamente)",
            "Score Boost x1.5"
          ]
        }
      }
    },
    publicProfile: {
      loading: "Cargando Enlaces",
      not_found: "Perfil no encontrado",
      not_found_desc: "Este usuario no existe o ha desactivado su perfil público.",
      back_home: "Volver al Inicio",
      contact: "Contactar"
    },
    pulse: {
      community: "Comunidad",
      subtitle: "Actividad en tiempo real",
      empty: "Todo está tranquilo por ahora...",
      view_more: "Ver más",
      update_info: "Actualizando cada {{interval}} seg",
      time: {
        just_now: "hace momentos",
        minutes: "hace {{count}}m",
        hours: "hace {{count}}h"
      }
    },
    redirect: {
      opened_title: "¡Enlace abierto!",
      opened_desc: "Ya puedes ver el contenido en tu navegador o Telegram.",
      back_to_app: "Volver a la App",
      preparing: "Preparando tu enlace...",
      fetch_error: "Error al obtener información.",
      go_back: "Volver",
      ad_notice: {
        title: "Preparando tu enlace...",
        msg: "Para ofrecerte este contenido gratis, necesitamos que veas 2 anuncios breves (menos de 10 segundos).",
        thanks: "¡Gracias por apoyar la comunidad! 💙",
        destination: "Destino",
        continue_btn: "Continuar y ver anuncios",
        cancel_btn: "Cancelar y volver",
        tip: "Tip: Si el enlace no carga, asegúrate de activar el 'Navegador Externo' en los ajustes de Telegram.",
        upsell_title: "¿Quieres acceso directo?",
        upsell_desc: "Hazte VIP y salta todos los anuncios."
      },
      safelink: {
        title: "Redirección Segura",
        desc: "Enlace verificado por el servicio social de TGLinktree"
      },
      almost_there: "¡Casi listo!",
      redirecting_to: "Estás siendo redirigido a:",
      continue_to_link: "Continuar al Enlace",
      wait_s: "Espera {{count}}s"
    },
    linkCard: {
      by: "por",
      anonymous: "Anónimo",
      promoted: "Promocionado",
      featured: "Destacado"
    },
    categories: {
      "Educación": "Educación",
      "Tecnología": "Tecnología",
      "Entretenimiento": "Entretenimiento",
      "Finanzas": "Finanzas",
      "Salud": "Salud",
      "Arte": "Arte",
      "Adultos": "Adultos",
      "Otros": "Otros",
      "ALL": "Todos"
    }
  }
};

function compareKeys(obj1, obj2, path = "") {
  for (const key in obj1) {
    const currentPath = path ? `${path}.${key}` : key;
    if (!(key in obj2)) {
      console.log(`Missing key in ES: ${currentPath}`);
    } else if (typeof obj1[key] === "object" && obj1[key] !== null) {
      compareKeys(obj1[key], obj2[key], currentPath);
    }
  }
}

compareKeys(resources.en, resources.es);
