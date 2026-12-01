/* ==========================================================
   Pla de tresoreria · Cafeteria El Racó
   Navegació, progrés, fórmules, fulls de mostra i neu
   ========================================================== */

(function () {
  "use strict";

  /* ---------- Dades del model (valors de referència) ---------- */
  const MESOS = ["Gen", "Febr", "Març", "Abr", "Maig", "Juny", "Jul", "Ag", "Set", "Oct", "Nov", "Des"];

  const M = {
    tiquets: [1000, 1100, 1300, 1400, 1500, 1450, 1200, 700, 1350, 1500, 1450, 1700],
    caf: [4000, 4400, 5200, 5600, 6000, 5800, 4800, 2800, 5400, 6000, 5800, 6800],
    cat: [0, 0, 800, 800, 800, 800, 800, 0, 800, 800, 800, 800],
    vend: [4000, 4400, 6000, 6400, 6800, 6600, 5600, 2800, 6200, 6800, 6600, 7600],
    rep: [400, 440, 600, 640, 680, 660, 560, 280, 620, 680, 660, 760],
    compres: [1200, 1320, 1800, 1920, 2040, 1980, 1680, 840, 1860, 2040, 1980, 2280],
    ivaComp: [120, 132, 180, 192, 204, 198, 168, 84, 186, 204, 198, 228],
    ini: [2110, -804.49, 441.01, 1114.52, 4249.53, 6023.03, 7444.54, 5733.54, 4251.05, 5672.56, 7277.56, 8699.07],
    cobCaf: [4400, 4840, 5720, 6160, 6600, 6380, 5280, 3080, 5940, 6600, 6380, 7480],
    cobCat: [0, 0, 0, 880, 880, 880, 880, 880, 0, 880, 880, 880],
    dev: [0, 0, 0, 1890, 0, 0, 0, 0, 0, 0, 0, 0],
    totCob: [4400, 4840, 5720, 8930, 7480, 7260, 6160, 3960, 5940, 7480, 7260, 8360],
    prov: [1320, 0, 1452, 1980, 2112, 2244, 2178, 1848, 924, 2046, 2244, 2178],
    llog: Array(12).fill(1089),
    nom: [1550, 1550, 1550, 1550, 1550, 1550, 3050, 1550, 1550, 1550, 1550, 3050],
    aut: Array(12).fill(300),
    sub: Array(12).fill(302.5),
    gest: Array(12).fill(121),
    ass: [600, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    fia: [1800, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    quota: Array(12).fill(231.99),
    iva: [0, 0, 0, 220.5, 0, 0, 598.5, 0, 0, 234.5, 0, 0],
    totPag: [7314.49, 3594.49, 5046.49, 5794.99, 5706.49, 5838.49, 7870.99, 5442.49, 4518.49, 5874.99, 5838.49, 7272.49],
    fin: [-804.49, 441.01, 1114.52, 4249.53, 6023.03, 7444.54, 5733.54, 4251.05, 5672.56, 7277.56, 8699.07, 9786.58],
    sop: [382.5, 394.5, 442.5, 454.5, 466.5, 460.5, 430.5, 346.5, 448.5, 466.5, 460.5, 490.5],
    dif: [17.5, 45.5, 157.5, 185.5, 213.5, 199.5, 129.5, -66.5, 171.5, 213.5, 199.5, 269.5],
    ints: [60, 59.14, 58.28, 57.41, 56.53, 55.66, 54.78, 53.89, 53, 52.1, 51.2, 50.3],
    res: [-810, -529.14, 591.72, 872.59, 1153.47, 1014.34, 315.22, -1643.89, 737, 1157.9, 1018.8, 1719.7],
    acc: [-810, -1339.14, -747.42, 125.18, 1278.64, 2292.99, 2608.21, 964.32, 1701.32, 2859.22, 3878.01, 5597.71]
  };

  const suma = (a) => a.reduce((x, y) => x + y, 0);
  const COLS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  function fmt(n, dec) {
    if (n === "" || n === null || n === undefined) return "";
    if (typeof n !== "number") return n;
    const d = dec === undefined ? (Number.isInteger(Math.round(n * 100) / 100) && Math.abs(n % 1) < 0.001 ? 0 : 2) : dec;
    return n.toLocaleString("es-ES", { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: true });
  }
  const e2 = (n) => fmt(n, 2);

  /* ---------- Constructor de fulls de mostra ---------- */
  // cel·la: valor | {v, c} on c són classes: etq cap sub input fx marca neg tot num buit
  function C(v, c) { return { v: v, c: c || "" }; }
  function num(v, extra) {
    const neg = typeof v === "number" && v < 0 ? " neg" : "";
    return C(typeof v === "number" ? e2(v) : v, "num" + neg + (extra ? " " + extra : ""));
  }

  function fila(etiqueta, valors, cls, total, clsEtq) {
    const r = [C(etiqueta, clsEtq || "etq")];
    valors.forEach((v) => r.push(num(v, cls)));
    if (total !== undefined) r.push(total === "" ? C("") : num(total, "tot"));
    return r;
  }

  function capMesos(ambTotal, titol) {
    const r = [C(titol || "", "cap")];
    MESOS.forEach((m) => r.push(C(m, "cap")));
    if (ambTotal) r.push(C("TOTAL", "cap"));
    return r;
  }
  function numMesos(ambTotal) {
    const r = [C("Núm. mes", "buit")];
    for (let i = 1; i <= 12; i++) r.push(C(i, "num buit"));
    if (ambTotal) r.push(C(""));
    return r;
  }
  function buida(n) { return Array.from({ length: n }, () => C("")); }

  const FULLS = {
    dades: {
      pestanya: "Dades",
      inici: 1,
      files: [
        [C("DADES DEL CAS · Cafeteria El Racó", "etq"), C("")],
        [C("Concepte", "cap"), C("Valor", "cap")],
        [C("Capital aportat per la propietària"), num(1000, "input")],
        [C("Préstec bancari"), num(12000, "input")],
        [C("Tipus d'interès anual del préstec"), C("6%", "num input")],
        [C("Termini del préstec (mesos)"), C("60", "num input")],
        [C("Inversió inicial: màquina i mobiliari (sense IVA)"), num(9000, "input")],
        [C("Vida útil de la inversió (anys)"), C("5", "num input")],
        [C("Preu mitjà per tiquet (sense IVA)"), num(4, "input")],
        [C("Cost variable (% sobre vendes)"), C("30%", "num input")],
        [C("IVA d'hostaleria i aliments"), C("10%", "num input")],
        [C("IVA general"), C("21%", "num input")],
        [C("Lloguer mensual (sense IVA)"), num(900, "input")],
        [C("Nòmina mensual (sou + Seguretat Social)"), num(1550, "input")],
        [C("Paga extra (juliol i desembre)"), num(1500, "input")],
        [C("Quota d'autònoma"), num(300, "input")],
        [C("Subministraments mensuals (sense IVA)"), num(250, "input")],
        [C("Gestoria mensual (sense IVA)"), num(100, "input")],
        [C("Assegurança anual (es paga al gener)"), num(600, "input")],
        [C("Fiança del local (es paga al gener)"), num(1800, "input")],
        [C("Vendes mensuals de càtering (sense IVA)"), num(800, "input")],
        [C("Devolució de l'IVA de la inversió (abril)"), num(1890, "fx marca")]
      ],
      llegenda: true
    },

    prestec: {
      pestanya: "Prestec",
      inici: 1,
      files: [
        [C("QUADRE DEL PRÉSTEC", "etq"), C(""), C(""), C(""), C("")],
        buida(5),
        [C("Mes", "cap"), C("Quota", "cap"), C("Interessos", "cap"), C("Capital retornat", "cap"), C("Capital pendent", "cap")],
        [C("0", "num"), C(""), C(""), C(""), num(12000, "fx marca")],
        [C("1", "num"), num(231.99, "fx marca"), num(60.0, "fx marca"), num(171.99, "fx marca"), num(11828.01, "fx marca")],
        [C("2", "num fx"), num(231.99, "fx"), num(59.14, "fx"), num(172.85, "fx"), num(11655.16, "fx")],
        [C("3", "num fx"), num(231.99, "fx"), num(58.28, "fx"), num(173.71, "fx"), num(11481.45, "fx")],
        [C("…", "buit"), C("…", "buit"), C("…", "buit"), C("…", "buit"), C("…", "buit")]
      ],
      salts: { 8: 16 },
      extra: [
        { fila: 16, cel: [C("12", "num fx"), num(231.99, "fx"), num(50.3, "fx"), num(181.69, "fx"), num(9878.36, "fx tot")] },
        { fila: "…", cel: [C("…", "buit"), C("…", "buit"), C("…", "buit"), C("…", "buit"), C("…", "buit")] },
        { fila: 64, cel: [C("60", "num fx"), num(231.99, "fx"), num(1.15, "fx"), num(230.84, "fx"), num(0, "fx tot")] }
      ],
      llegenda: true
    },

    vendes: {
      pestanya: "Vendes",
      inici: 1,
      files: [
        [C("PREVISIÓ DE VENDES", "etq")].concat(buida(13)),
        numMesos(true),
        capMesos(true),
        fila("Tiquets venuts", M.tiquets.map((x) => fmt(x, 0)), "input", fmt(suma(M.tiquets), 0)),
        fila("Vendes cafeteria", M.caf, "fx marca", suma(M.caf)),
        fila("Vendes càtering", M.cat, "fx", suma(M.cat)),
        fila("Total vendes", M.vend, "fx marca", suma(M.vend)),
        fila("IVA repercutit", M.rep, "fx marca", suma(M.rep)),
        fila("Compres (cost variable)", M.compres, "fx marca", suma(M.compres)),
        fila("IVA suportat de les compres", M.ivaComp, "fx marca", suma(M.ivaComp))
      ],
      llegenda: true
    },

    tresCob: {
      pestanya: "Tresoreria",
      inici: 1,
      files: [
        [C("PLA DE TRESORERIA · Cafeteria El Racó", "etq")].concat(buida(13)),
        numMesos(true),
        capMesos(true),
        fila("SALDO INICIAL", M.ini, "fx", "", "etq sub"),
        [C("COBRAMENTS", "sub")].concat(buida(13).map(() => C("", "sub"))),
        fila("Vendes cafeteria (amb IVA)", M.cobCaf, "fx marca", suma(M.cobCaf)),
        fila("Càtering (cobrament a 30 dies)", M.cobCat, "fx marca", suma(M.cobCat)),
        fila("Devolució IVA de la inversió", M.dev, "", suma(M.dev)),
        fila("TOTAL COBRAMENTS", M.totCob, "fx marca tot", suma(M.totCob), "etq tot")
      ],
      llegenda: true
    },

    tresPag: {
      pestanya: "Tresoreria",
      inici: 10,
      files: [
        [C("PAGAMENTS", "sub")].concat(buida(13).map(() => C("", "sub"))),
        fila("Proveïdors", M.prov, "fx marca", suma(M.prov)),
        fila("Lloguer (amb IVA)", M.llog, "fx", suma(M.llog)),
        fila("Nòmines", M.nom, "fx marca", suma(M.nom)),
        fila("Quota d'autònoma", M.aut, "fx", suma(M.aut)),
        fila("Subministraments (amb IVA)", M.sub, "fx", suma(M.sub)),
        fila("Gestoria (amb IVA)", M.gest, "fx", suma(M.gest)),
        fila("Assegurança", M.ass, "fx marca", suma(M.ass)),
        fila("Fiança del local", M.fia, "fx", suma(M.fia)),
        fila("Quota del préstec", M.quota, "fx", 2783.88),
        fila("Liquidació d'IVA (model 303)", Array(12).fill(0), "", 0),
        fila("TOTAL PAGAMENTS", M.totPag.map((v, i) => v - M.iva[i]), "fx marca tot", suma(M.totPag) - suma(M.iva), "etq tot")
      ],
      llegenda: true
    },

    tresSaldo: {
      pestanya: "Tresoreria",
      inici: 21,
      files: [
        fila("TOTAL PAGAMENTS", M.totPag.map((v, i) => v - M.iva[i]), "tot", suma(M.totPag) - suma(M.iva), "etq tot"),
        fila("SALDO FINAL", M.fin.map((v, i) => v + M.iva.slice(0, i + 1).reduce((a, b) => a + b, 0)), "fx marca", "", "etq sub")
      ],
      extraFiles: [
        { n: 4, cel: fila("SALDO INICIAL", M.ini.map((v, i) => i === 0 ? v : v + M.iva.slice(0, i).reduce((a, b) => a + b, 0)), "fx marca", "", "etq sub") }
      ],
      llegenda: true
    },

    iva: {
      pestanya: "Tresoreria",
      inici: 24,
      files: [
        [C("CÀLCUL DE L'IVA", "sub")].concat(buida(13).map(() => C("", "sub"))),
        fila("IVA repercutit", M.rep, "fx marca", suma(M.rep)),
        fila("IVA suportat", M.sop, "fx marca", suma(M.sop)),
        fila("Diferència (a pagar si és positiva)", M.dif, "fx marca", suma(M.dif))
      ],
      llegenda: true
    },

    iva303: {
      pestanya: "Tresoreria",
      inici: 20,
      files: [
        fila("Liquidació d'IVA (model 303)", M.iva, "fx", suma(M.iva))
      ],
      marques: [[0, 4], [0, 7], [0, 10]]
    },

    resultats: {
      pestanya: "Resultats",
      inici: 1,
      files: [
        [C("COMPTE DE RESULTATS PREVISIONAL", "etq")].concat(buida(13)),
        numMesos(true),
        capMesos(true),
        fila("Vendes", M.vend, "fx", suma(M.vend)),
        fila("Compres (cost variable)", M.compres.map((x) => -x), "fx", -suma(M.compres)),
        fila("Lloguer", Array(12).fill(-900), "fx", -10800),
        fila("Personal", Array(12).fill(-1800), "fx marca", -21600),
        fila("Quota d'autònoma", Array(12).fill(-300), "fx", -3600),
        fila("Subministraments", Array(12).fill(-250), "fx", -3000),
        fila("Gestoria", Array(12).fill(-100), "fx", -1200),
        fila("Assegurança", Array(12).fill(-50), "fx marca", -600),
        fila("Amortització", Array(12).fill(-150), "fx marca", -1800),
        fila("Interessos del préstec", M.ints.map((x) => -x), "fx marca", -suma(M.ints)),
        fila("RESULTAT DEL MES", M.res, "fx marca tot", suma(M.res), "etq tot"),
        fila("Resultat acumulat", M.acc, "fx marca", "", "etq sub")
      ],
      llegenda: true
    },

    comparacio: {
      pestanya: "Resultats",
      inici: 17,
      files: [
        [C("PER QUÈ NO COINCIDEIXEN?", "sub"), C("", "sub")],
        [C("Benefici de l'any", "etq"), num(5597.71, "fx marca")],
        [C("Diners guanyats a la tresoreria", "etq"), num(7676.58, "fx marca")],
        [C("Diferència que cal explicar", "etq tot"), num(2078.86, "fx marca tot")],
        buida(2),
        [C("Partides que expliquen la diferència", "cap"), C("Import", "cap")],
        [C("+ Amortització (despesa sense pagament)"), num(1800, "fx")],
        [C("− Capital del préstec retornat (pagament sense despesa)"), num(-2121.64, "fx")],
        [C("− Fiança (pagament sense despesa)"), num(-1800, "fx")],
        [C("+ Devolució IVA inversió (cobrament sense ingrés)"), num(1890, "fx")],
        [C("+ Compres de desembre encara per pagar"), num(2280, "fx")],
        [C("− Càtering de desembre encara per cobrar"), num(-800, "fx")],
        [C("+ IVA cobrat i encara no ingressat (net)"), num(830.5, "fx")],
        [C("TOTAL (ha de coincidir amb la diferència)", "etq tot"), num(2078.86, "fx marca tot")]
      ],
      llegenda: true
    },

    grafic: {
      pestanya: "Resultats",
      inici: 33,
      files: [
        capMesos(false, "Dades del gràfic"),
        fila("Saldo de tresoreria", M.fin, "fx"),
        fila("Benefici acumulat", M.acc, "fx")
      ],
      llegenda: true
    }
  };

  function pintaFull(el, def) {
    const ncols = Math.max(...def.files.map((f) => f.length), ...(def.extra || []).map((e) => e.cel.length));
    let html = '<div class="full-wrap"><div class="full-titol">Full de càlcul · pestanya <span class="pestanya">' + def.pestanya + "</span></div>";
    html += '<div class="full-scroll"><table class="full"><thead><tr><th></th>';
    for (let c = 0; c < ncols; c++) html += "<th>" + COLS[c] + "</th>";
    html += "</tr></thead><tbody>";

    const filaHTML = (n, cels) => {
      let h = "<tr><th>" + n + "</th>";
      for (let c = 0; c < ncols; c++) {
        const cel = cels[c] || C("");
        h += '<td class="' + cel.c + '">' + (cel.v === undefined ? "" : cel.v) + "</td>";
      }
      return h + "</tr>";
    };

    (def.extraFiles || []).forEach((x) => { html += filaHTML(x.n, x.cel); html += filaHTML("…", buida(ncols).map(() => C("…", "buit"))); });

    def.files.forEach((cels, i) => {
      if (def.marques) {
        def.marques.forEach(([fi, ci]) => { if (fi === i && cels[ci]) cels[ci].c += " marca"; });
      }
      html += filaHTML(def.inici + i, cels);
    });
    (def.extra || []).forEach((x) => { html += filaHTML(x.fila, x.cel); });

    html += "</tbody></table></div>";
    if (def.llegenda) {
      html += '<div class="llegenda"><span class="l-input">dada que escrius</span><span class="l-fx">calculada amb fórmula</span><span class="l-marca">fórmula d\'aquest pas</span></div>';
    }
    html += "</div>";
    el.innerHTML = html;
  }

  document.querySelectorAll("[data-full]").forEach((el) => {
    const def = FULLS[el.dataset.full];
    if (def) pintaFull(el, JSON.parse(JSON.stringify(def)));
  });

  /* ---------- Fórmules: castellà / anglès i còpia ---------- */
  const fx = [];
  document.querySelectorAll(".formula").forEach((f) => {
    const code = f.querySelector("code");
    const es = code.textContent.trim();
    code.dataset.es = es;
    fx.push(code);
    if (f.dataset.cel) {
      const s = document.createElement("span");
      s.className = "cel";
      s.textContent = f.dataset.cel;
      f.insertBefore(s, code);
    }
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = "Copia";
    b.addEventListener("click", () => {
      const text = code.textContent;
      const ok = () => { b.textContent = "Copiada!"; b.classList.add("copiat"); setTimeout(() => { b.textContent = "Copia"; b.classList.remove("copiat"); }, 1400); };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(ok, ok); else ok();
    });
    f.appendChild(b);
  });

  function aAngles(s) {
    return s
      .replace(/CONTAR\.SI\(/g, "COUNTIF(")
      .replace(/INDICE\(/g, "INDEX(")
      .replace(/PAGO\(/g, "PMT(")
      .replace(/SUMA\(/g, "SUM(")
      .replace(/(^|[^A-Z.])SI\(/g, "$1IF(")
      .replace(/(^|[^A-Z.])O\(/g, "$1OR(")
      .replace(/;/g, ",");
  }

  const LS = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* res */ } }
  };

  const btnIdioma = document.getElementById("btn-idioma");
  function aplicaIdioma(en) {
    fx.forEach((c) => { c.textContent = en ? aAngles(c.dataset.es) : c.dataset.es; });
    btnIdioma.setAttribute("aria-pressed", en ? "true" : "false");
    btnIdioma.textContent = en ? "Fórmules: anglés" : "Fórmules: castellà";
    LS.set("tres-en", en ? "1" : "0");
  }
  btnIdioma.addEventListener("click", () => aplicaIdioma(btnIdioma.getAttribute("aria-pressed") !== "true"));
  aplicaIdioma(LS.get("tres-en") === "1");

  /* ---------- Navegació ---------- */
  const pagines = Array.from(document.querySelectorAll(".pagina"));
  const menu = document.getElementById("menu");
  let grupActual = null;

  pagines.forEach((p) => {
    if (p.dataset.grup !== grupActual) {
      grupActual = p.dataset.grup;
      const g = document.createElement("div");
      g.className = "grup";
      g.textContent = grupActual;
      menu.appendChild(g);
    }
    const a = document.createElement("a");
    a.href = "#" + p.id;
    a.dataset.id = p.id;
    const ico = p.dataset.pas
      ? '<span class="num">' + p.dataset.pas + "</span>"
      : '<span class="ico">' + (p.dataset.ico || "•") + "</span>";
    a.innerHTML = ico + "<span>" + p.dataset.titol + "</span>";
    menu.appendChild(a);
  });

  // Navegació inferior
  pagines.forEach((p, i) => {
    const nav = document.createElement("div");
    nav.className = "nav-peu";
    if (i > 0) {
      const ant = pagines[i - 1];
      nav.innerHTML += '<a href="#' + ant.id + '"><small>← Anterior</small><b>' + ant.dataset.titol + "</b></a>";
    }
    if (i < pagines.length - 1) {
      const seg = pagines[i + 1];
      nav.innerHTML += '<a class="seg" href="#' + seg.id + '"><small>Següent →</small><b>' + seg.dataset.titol + "</b></a>";
    }
    p.appendChild(nav);
  });

  // Caselles de "fet"
  const passos = pagines.filter((p) => p.dataset.pas);
  passos.forEach((p) => {
    const box = document.createElement("div");
    box.className = "fet-box";
    const id = "fet-" + p.id;
    box.innerHTML = '<input type="checkbox" id="' + id + '"><label for="' + id + '">He acabat el pas ' + p.dataset.pas + " i els valors de control coincideixen</label>";
    p.insertBefore(box, p.querySelector(".nav-peu"));
    const chk = box.querySelector("input");
    chk.checked = LS.get(id) === "1";
    chk.addEventListener("change", () => { LS.set(id, chk.checked ? "1" : "0"); actualitzaProgres(); });
  });

  function actualitzaProgres() {
    let fets = 0;
    passos.forEach((p) => {
      const fet = LS.get("fet-" + p.id) === "1";
      if (fet) fets++;
      const a = menu.querySelector('a[data-id="' + p.id + '"]');
      if (a) a.classList.toggle("fet", fet);
    });
    document.getElementById("progres-text").textContent = fets + " de " + passos.length + " passos fets";
    document.getElementById("progres-barra").style.width = (100 * fets / passos.length) + "%";
  }

  function mostra() {
    const id = (location.hash || "#inici").slice(1);
    const p = document.getElementById(id) && document.getElementById(id).classList.contains("pagina") ? document.getElementById(id) : pagines[0];
    pagines.forEach((x) => x.classList.toggle("visible", x === p));
    menu.querySelectorAll("a").forEach((a) => a.classList.toggle("actiu", a.dataset.id === p.id));
    document.getElementById("titol-mobil").textContent = p.dataset.titol;
    document.body.classList.remove("menu-obert");
    window.scrollTo(0, 0);
    LS.set("tres-ultima", p.id);
  }
  window.addEventListener("hashchange", mostra);
  if (!location.hash && LS.get("tres-ultima")) location.hash = "#" + LS.get("tres-ultima");
  mostra();
  actualitzaProgres();

  document.getElementById("btn-menu").addEventListener("click", () => document.body.classList.toggle("menu-obert"));
  document.querySelector("main").addEventListener("click", (e) => {
    if (document.body.classList.contains("menu-obert") && !e.target.closest("#btn-menu")) document.body.classList.remove("menu-obert");
  });

  document.getElementById("btn-reinicia").addEventListener("click", () => {
    if (!window.confirm("Vols esborrar les marques de passos fets?")) return;
    passos.forEach((p) => { LS.set("fet-" + p.id, "0"); const c = document.getElementById("fet-" + p.id); if (c) c.checked = false; });
    actualitzaProgres();
  });

  /* ---------- Neu ---------- */
  const canvas = document.getElementById("neu");
  const ctx = canvas.getContext("2d");
  const btnNeu = document.getElementById("btn-neu");
  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let flocs = [], anim = null, W = 0, H = 0;

  function mida() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  function crea() {
    const n = Math.min(90, Math.round(W / 16));
    flocs = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: 1 + Math.random() * 2.6,
      v: 0.3 + Math.random() * 0.9,
      o: Math.random() * Math.PI * 2
    }));
  }
  function pas() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "rgba(180, 200, 215, 0.75)";
    flocs.forEach((f) => {
      f.y += f.v; f.o += 0.01; f.x += Math.sin(f.o) * 0.35;
      if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
    });
    anim = requestAnimationFrame(pas);
  }
  function neu(on) {
    btnNeu.setAttribute("aria-pressed", on ? "true" : "false");
    LS.set("tres-neu", on ? "1" : "0");
    if (on && !anim) { mida(); crea(); pas(); }
    if (!on && anim) { cancelAnimationFrame(anim); anim = null; ctx.clearRect(0, 0, W, H); }
  }
  window.addEventListener("resize", () => { if (anim) { mida(); crea(); } });
  btnNeu.addEventListener("click", () => neu(btnNeu.getAttribute("aria-pressed") !== "true"));
  const pref = LS.get("tres-neu");
  neu(pref === null ? !reduit : pref === "1");
})();
