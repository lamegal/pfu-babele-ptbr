//var classes = {
  //"Arcanist": "Arcanista",
  //"Ace of Cards": "Carteador",
 // "Chanter": "Virtuoso",
 // "Chimerist": "Quimerista",
 // "Commander": "Comandante",
 //"Dancer": "Dançarino",
  // "Darkblade": "Guerreiro Sombrio",
  //  "Elementalist": "Elementalista",
 // "Entropist": "Entropista",
  //"Esper": "Esper",
  //"Floralist": "Floralista",
  //"Gourmet": "Gourmet",
  //"Invoker": "Invocador",
  //"Merchant": "Mercador",
  //"Fury": "Furioso",
  //"Guardian": "Guardião",
  //"Loremaster": "Erudito",
  //"Mutant": "Mutante",
  //"Necromancer": "Necromante",
  //"Rogue": "Ladino",
  //"Sharpshooter": "Atirador",
  //"Spiritist": "Espiritualista",
  //"Symbolist": "Simbolista",
  //"Tinkerer": "Inventor",
  //"Wayfarer": "Andarilho",
  //"Weaponmaster": "Mestre de Armas",
//}

Hooks.on('init', () => {
  console.log("PFU BR | Tradução para PT_BR Iniciada.");
  game.babele.register({
    module: 'pfu-babele-ptbr',
    lang: 'pt-BR',
    dir: 'compendium/pt-BR'
  });

  game.babele.registerConverters({
    'effects': (value, translations) => {
      return translateValueKeys(['name', 'source', 'description'], value, translations);
    },
    /*'classNames': (fuClass) => {
      let fuClassNames = fuClass.split(', ');
      let translated = [];
      fuClassNames.map(fuClassNames => fuClassNames.trim()).forEach(fuClassNames => {
        let keys = Object.keys(classes);
        let translatedName = fuClassNames;
        keys.forEach(key =>{
          translatedName = translatedName.replace(key, classes[key])
        });
        translated.push(translatedName)
      });
      return translated.join(', ')
    } */
  });
})

function translateValueKeys(keys, value, translations) {
  if (!value || !translations) {
    return value;
  }

  return value.map((item, i) => {
    const data = translations[i];
    if (!data || typeof data !== 'object') {
      return item;
    }

    keys.forEach(k => {
      if (data[k] != null && item && typeof item === 'object') {
        item[k] = data[k];
      }
    });

return item;
  });
}

Hooks.once('ready', () => {
  if (game.system.id !== 'projectfu') return;

  libWrapper.register(
    'pfu-babele-ptbr',
    'foundry.applications.ux.TextEditor.implementation.enrichHTML',
    async function (wrapped, content, options = {}) {
      if (
        options.custom === false ||
        typeof content !== 'string' ||
        !/@DATA\[\s*key\./.test(content)
      ) {
        return wrapped(content, options);
      }

      const rollData = typeof options.rollData === 'function'
        ? await options.rollData()
        : options.rollData;

      const prepared = content.replace(
        /@DATA\[\s*(key\.[^\]]+)\]/g,
        (original, path) => {
          const value = foundry.utils.getProperty(rollData ?? {}, path.trim());
          if (value == null) return original;

          const span = document.createElement('span');
          span.textContent = String(value);
          return span.innerHTML;
        },
      );

      return wrapped(prepared, { ...options, rollData });
    },
    'WRAPPER',
  );
});