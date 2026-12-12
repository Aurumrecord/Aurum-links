/*
  AURUM LINKS — MODIFICATION D'UNE SORTIE
  À chaque nouvelle sortie, modifie uniquement les informations dans RELEASE ci-dessous.
  Garde les guillemets et les virgules.
  Pour une plateforme pas encore disponible, laisse "".
  Ne touche pas à la partie SÉCURITÉ en bas du fichier.
*/
var RELEASE = {
  title: "KNIFE",
  artist: "JaRo",
  cover: "cover.jpg",
  links: {
    spotify: "COLLE_ICI_LE_LIEN_SPOTIFY_DIRECT_DU_MORCEAU",
    youtubeMusic: "",
    youtube: "https://youtube.com/@aurum-rec?si=KB-csLGKkme14zdf",
    deezer: "",
    appleMusic: "https://music.apple.com/cd/album/knife/6838932103?i=6838932105&ls",
    amazonMusic: "https://music.amazon.fr/tracks/B0HST6S2W6/?ref=dm_sh_a2FmCJi1J0RPkWkK3DZdMcaeS"
  },
  socials: {
    jaro: {
      instagram: "https://www.instagram.com/jaro_pj_?avpt=MXBtMWNubnlzdTNzdg==",
      tiktok: "https://www.tiktok.com/@jaro_pj?_r=1&_t=ZS-9CAEDhHEHLu"
    },
    aurumRec: {
      instagram: "https://www.instagram.com/aurum_rec?bqrl=cXM1M28zMTllcXhr",
      tiktok: "https://www.tiktok.com/@aurum_rec?_r=1&_t=ZS-9CAEHMAyJUu"
    }
  }
};

/* =====================  SÉCURITÉ — NE PAS MODIFIER  =====================
   - Seuls les liens https:// vers les domaines autorisés sont gardés.
   - Tout autre lien (javascript:, data:, http://, domaine inconnu,
     texte "COLLE_ICI...") est remplacé par "" et donc ignoré.
   - L'objet final est gelé : il ne peut plus être modifié par un autre script.
*/
(function () {
  "use strict";

  var ALLOWED = {
    spotify: ["open.spotify.com", "spotify.link"],
    youtubeMusic: ["music.youtube.com"],
    youtube: ["youtube.com", "youtu.be"],
    deezer: ["deezer.com", "link.deezer.com", "dzr.page.link"],
    appleMusic: ["music.apple.com", "itunes.apple.com"],
    amazonMusic: ["music.amazon.fr", "music.amazon.com", "amzn.to", "amzn.eu"],
    instagram: ["instagram.com"],
    tiktok: ["tiktok.com"]
  };

  function safeUrl(value, key) {
    if (typeof value !== "string" || value === "" || value.length > 600) return "";
    try {
      var u = new URL(value.trim());
      if (u.protocol !== "https:") return "";
      if (u.username || u.password) return "";
      var host = u.hostname.toLowerCase();
      var domains = ALLOWED[key] || [];
      for (var i = 0; i < domains.length; i++) {
        if (host === domains[i] || host.slice(-(domains[i].length + 1)) === "." + domains[i]) {
          return u.href;
        }
      }
    } catch (e) {}
    return "";
  }

  function safeText(value, max) {
    return typeof value === "string" ? value.slice(0, max) : "";
  }

  function safeCover(value) {
    // fichier local simple uniquement (ex: cover.jpg), pas de dossier ni de lien externe
    return typeof value === "string" && /^[A-Za-z0-9_\-]+\.(jpg|jpeg|png|webp)$/i.test(value)
      ? value
      : "cover.jpg";
  }

  var links = {};
  Object.keys(ALLOWED).forEach(function (key) {
    if (key === "instagram" || key === "tiktok") return;
    links[key] = safeUrl(RELEASE.links && RELEASE.links[key], key);
  });

  function cleanSocials(s) {
    s = s || {};
    return Object.freeze({
      instagram: safeUrl(s.instagram, "instagram"),
      tiktok: safeUrl(s.tiktok, "tiktok")
    });
  }

  var clean = Object.freeze({
    title: safeText(RELEASE.title, 100),
    artist: safeText(RELEASE.artist, 100),
    cover: safeCover(RELEASE.cover),
    links: Object.freeze(links),
    socials: Object.freeze({
      jaro: cleanSocials(RELEASE.socials && RELEASE.socials.jaro),
      aurumRec: cleanSocials(RELEASE.socials && RELEASE.socials.aurumRec)
    })
  });

  Object.defineProperty(window, "AURUM_RELEASE", {
    value: clean,
    writable: false,
    configurable: false,
    enumerable: true
  });
})();
