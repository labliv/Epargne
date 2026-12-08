function ajouterSetOnePiece() {
  const html = HtmlService
    .createHtmlOutputFromFile('Inv_ONE_PIECE_cards')
    .setWidth(450)
    .setHeight(240);

  SpreadsheetApp
    .getUi()
    .showModalDialog(html, 'Ajouter une carte One Piece');
}


function enregistrerSetOnePiece(codeSet) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Liste');

  if (!sheet) {
    throw new Error('La feuille "Liste" est introuvable.');
  }

  codeSet = String(codeSet || '')
    .trim()
    .toUpperCase();

  if (!codeSet) {
    throw new Error('Aucun code renseigné.');
  }

  const colonneDI = 113;
  const premiereLigne = 5;

  const derniereLigneSheet = Math.max(
    sheet.getLastRow(),
    premiereLigne
  );

  const valeurs = sheet
    .getRange(
      premiereLigne,
      colonneDI,
      derniereLigneSheet - premiereLigne + 1,
      1
    )
    .getDisplayValues();

  let derniereLigneRemplie = premiereLigne - 1;

  for (let i = valeurs.length - 1; i >= 0; i--) {
    if (String(valeurs[i][0]).trim() !== '') {
      derniereLigneRemplie = premiereLigne + i;
      break;
    }
  }

  const ligneDestination = derniereLigneRemplie + 1;

  // Enregistrement du code en DI
  sheet
    .getRange(ligneDestination, colonneDI)
    .setValue(codeSet);

  SpreadsheetApp.flush();

  // Import des données Cardmarket
  importCardmarket();

  SpreadsheetApp.flush();

  return {
    codeSet: codeSet,
    ligneDestination: ligneDestination
  };
}


function ouvrirSelectionIdProduct(codeSet, ligneDestination) {
  codeSet = String(codeSet || '')
    .trim()
    .toUpperCase();

  ligneDestination = Number(ligneDestination);

  if (!codeSet) {
    throw new Error('Le code de la carte est vide.');
  }

  if (!ligneDestination || ligneDestination < 5) {
    throw new Error('La ligne de destination est invalide.');
  }

  const template = HtmlService.createTemplateFromFile(
    'SelectionIdCard'
  );

  template.codeSet = codeSet;
  template.ligneDestination = ligneDestination;

  const html = template
    .evaluate()
    .setWidth(600)
    .setHeight(500);

  SpreadsheetApp
    .getUi()
    .showModalDialog(
      html,
      'Sélectionner un idProduct pour ' + codeSet
    );
}


function rechercherIdProducts(codeSet) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Referentiel IDs');

  if (!sheet) {
    throw new Error(
      'La feuille "Referentiel IDs" est introuvable.'
    );
  }

  codeSet = String(codeSet || '')
    .trim()
    .toUpperCase();

  const ligneEntete = 4;
  const premiereLigneDonnees = 5;
  const derniereLigne = sheet.getLastRow();
  const derniereColonne = sheet.getLastColumn();

  if (derniereLigne < premiereLigneDonnees) {
    return [];
  }

  const entetes = sheet
    .getRange(ligneEntete, 1, 1, derniereColonne)
    .getDisplayValues()[0]
    .map(normaliserEntete);

  const indexId = trouverIndexEntete(
    entetes,
    ['id', 'idproduct', 'productid']
  );

  const indexName = trouverIndexEntete(
    entetes,
    ['name', 'nom']
  );

  const indexLow = trouverIndexEntete(
    entetes,
    ['low', 'prixlow', 'lowprice']
  );

  if (indexId === -1) {
    throw new Error(
      'La colonne "Id" ou "idProduct" est introuvable dans la ligne 4.'
    );
  }

  if (indexName === -1) {
    throw new Error(
      'La colonne "Name" est introuvable dans la ligne 4.'
    );
  }

  if (indexLow === -1) {
    throw new Error(
      'La colonne "Low" est introuvable dans la ligne 4.'
    );
  }

  const donnees = sheet
    .getRange(
      premiereLigneDonnees,
      1,
      derniereLigne - premiereLigneDonnees + 1,
      derniereColonne
    )
    .getDisplayValues();

  const resultats = donnees
    .filter(function(ligne) {
      const name = String(ligne[indexName] || '')
        .trim()
        .toUpperCase();

      return name.includes(codeSet);
    })
    .map(function(ligne) {
      return {
        idProduct: String(ligne[indexId] || '').trim(),
        name: String(ligne[indexName] || '').trim(),
        low: String(ligne[indexLow] || '').trim() || 'N/A'
      };
    })
    .filter(function(produit) {
      return produit.idProduct !== '';
    });

  // Suppression des éventuels doublons d'idProduct
  const produitsUniques = [];
  const idsDejaPresents = new Set();

  resultats.forEach(function(produit) {
    if (!idsDejaPresents.has(produit.idProduct)) {
      idsDejaPresents.add(produit.idProduct);
      produitsUniques.push(produit);
    }
  });

  return produitsUniques;
}


function enregistrerIdProduct(idProduct, ligneDestination) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Liste');

  if (!sheet) {
    throw new Error('La feuille "Liste" est introuvable.');
  }

  idProduct = String(idProduct || '').trim();
  ligneDestination = Number(ligneDestination);

  if (!idProduct) {
    throw new Error('Aucun idProduct sélectionné.');
  }

  if (!ligneDestination || ligneDestination < 5) {
    throw new Error('La ligne de destination est invalide.');
  }

  // DJ = colonne 114
  const colonneDJ = 114;

  sheet
    .getRange(ligneDestination, colonneDJ)
    .setValue(idProduct);

  SpreadsheetApp.flush();

  return {
    idProduct: idProduct,
    cellule: 'DJ' + ligneDestination
  };
}


function normaliserEntete(valeur) {
  return String(valeur || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');
}


function trouverIndexEntete(entetes, nomsPossibles) {
  for (let i = 0; i < nomsPossibles.length; i++) {
    const index = entetes.indexOf(
      normaliserEntete(nomsPossibles[i])
    );

    if (index !== -1) {
      return index;
    }
  }

  return -1;
}

// ======================================================
// OUVERTURE DE LA FENÊTRE D'ACHAT
// ======================================================

function ouvrirAjoutAchat(ligneDestination) {

  ligneDestination = Number(ligneDestination);

  if (
    !Number.isInteger(ligneDestination) ||
    ligneDestination < 5
  ) {
    throw new Error(
      "La ligne de destination est invalide."
    );
  }


  const template =
    HtmlService.createTemplateFromFile(
      "SelectionInfoCard"
    );


  template.ligneDestination =
    ligneDestination;


  const html =
    template
      .evaluate()
      .setWidth(450)
      .setHeight(560);


  SpreadsheetApp
    .getUi()
    .showModalDialog(
      html,
      "Informations d'achat"
    );

}


// ======================================================
// ENREGISTREMENT DE LA RARETÉ, QUANTITÉ ET DU MONTANT
// ======================================================

function enregistrerAchatCarte(
  ligneDestination,
  rarete,
  quantite,
  montant
) {

  const spreadsheet =
    SpreadsheetApp.getActiveSpreadsheet();


  const sheet =
    spreadsheet.getSheetByName(
      "Liste"
    );


  if (!sheet) {

    throw new Error(
      'La feuille "Liste" est introuvable.'
    );

  }


  ligneDestination =
    Number(ligneDestination);


  rarete =
    String(rarete || "")
      .trim()
      .toUpperCase();


  quantite =
    Number(quantite);


  /*
   * Accepte :
   *
   * 12.50
   * 12,50
   * 1 250,50
   */

  montant =
    Number(
      String(montant || "")
        .trim()
        .replace(/\s/g, "")
        .replace(",", ".")
    );


  // ==========================================
  // Validation de la ligne
  // ==========================================

  if (
    !Number.isInteger(ligneDestination) ||
    ligneDestination < 5
  ) {

    throw new Error(
      "La ligne de destination est invalide."
    );

  }


  // ==========================================
  // Validation de la rareté
  // ==========================================

  const raretesAutorisees = [
    "C",
    "UC",
    "R",
    "SR",
    "SEC",
    "TR",
    "L",
    "DON",
    "ALT",
    "PROMO",
    "SPECIAL",
    "MANGA"
  ];


  if (
    !raretesAutorisees.includes(rarete)
  ) {

    throw new Error(
      "La rareté sélectionnée est invalide."
    );

  }


  // ==========================================
  // Validation de la quantité
  // ==========================================

  if (
    !Number.isInteger(quantite) ||
    quantite <= 0
  ) {

    throw new Error(
      "La quantité doit être un nombre entier supérieur à zéro."
    );

  }


  // ==========================================
  // Validation du montant
  // ==========================================

  if (
    !Number.isFinite(montant) ||
    montant < 0
  ) {

    throw new Error(
      "Le montant d'achat est invalide."
    );

  }


  /*
   * Colonnes de Liste :
   *
   * DN = 118 = rareté
   * DO = 119 = quantité
   * DP = 120 = montant total
   */

  const colonneRarete = 124;


  /*
   * Écriture en une seule opération
   * dans DN:DP sur la même ligne.
   */

  // DT = rareté
  sheet
    .getRange(ligneDestination, 124)
    .setValue(rarete);

  // DO = quantité
  sheet
    .getRange(ligneDestination, 119)
    .setValue(quantite);

  // DP = montant d'achat
  sheet
    .getRange(ligneDestination, 120)
    .setValue(montant);


  /*
   * Format numérique de DP :
   * deux décimales.
   */

  sheet
    .getRange(
      ligneDestination,
      120
    )
    .setNumberFormat(
      "0.00"
    );


  SpreadsheetApp.flush();


  return {

    ligne: ligneDestination,

    rarete: rarete,

    quantite: quantite,

    montant: montant,

    cellules: {
      rarete: "DN" + ligneDestination,
      quantite: "DO" + ligneDestination,
      montant: "DP" + ligneDestination
    }

  };

}