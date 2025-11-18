// CTO
// MONTANT
// Ouvre la fenêtre HTML pour saisir les montants
function Montant_CTO() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_CTO");
  if (!plage) {
    SpreadsheetApp.getUi().alert("Plage nommée CTO introuvable !");
    return;
  }

  var valeurs = plage.getValues();
  var entetes = valeurs[0];
  var colValeur = entetes.indexOf("Valeur");

  // Récupère la liste des valeurs
  var listeValeurs = [];
  for (var i = 1; i < valeurs.length; i++) {
    listeValeurs.push(valeurs[i][colValeur]);
  }

  // Prépare le template HTML
  var template = HtmlService.createTemplateFromFile("CTO_montant");
  template.valeurs = listeValeurs;
  var page = template.evaluate().setWidth(400).setHeight(400);
  SpreadsheetApp.getUi().showModalDialog(page, "Actualisation prix achat");
}

// Fonction appelée depuis le formulaire HTML
function appliquer_montant_CTO(data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_CTO");
  if (!plage) throw new Error("Plage CTO introuvable !");

  var valeurs = plage.getValues();
  var entetes = valeurs[0]; 
  var colValeur = entetes.indexOf("Valeur");
  var colTotal = entetes.indexOf("Prix achat");

  // On va stocker uniquement les nouvelles valeurs de la colonne "Prix achat"
  var majColonne = [];

  for (var i = 1; i < valeurs.length; i++) {
    var nom = valeurs[i][colValeur];
    var item = data.find(d => d.nom === nom);

    if (item) {
      majColonne.push([item.montant]); // remplace
    } else {
      majColonne.push([valeurs[i][colTotal]]); // garde l’existant
    }
  }

  // On écrit seulement dans la colonne "Total achat"
  var plageColonne = plage.offset(1, colTotal, majColonne.length, 1);
  plageColonne.setValues(majColonne);
}

// QUANTITE
// Ouvre la fenêtre HTML pour saisir les montants
function Quantite_CTO() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_CTO");
  if (!plage) {
    SpreadsheetApp.getUi().alert("Plage nommée CTO introuvable !");
    return;
  }

  var valeurs = plage.getValues();
  var entetes = valeurs[0];
  var colValeur = entetes.indexOf("Valeur");

  // Récupère la liste des valeurs
  var listeValeurs = [];
  for (var i = 1; i < valeurs.length; i++) {
    listeValeurs.push(valeurs[i][colValeur]);
  }

  // Prépare le template HTML
  var template = HtmlService.createTemplateFromFile("CTO_quantite");
  template.valeurs = listeValeurs;
  var page = template.evaluate().setWidth(400).setHeight(400);
  SpreadsheetApp.getUi().showModalDialog(page, "Actualisation quantité");
}

// Fonction appelée depuis le formulaire HTML
function appliquer_quantite_CTO(data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_CTO");
  if (!plage) throw new Error("Plage CTO introuvable !");

  var valeurs = plage.getValues();
  var entetes = valeurs[0]; 
  var colValeur = entetes.indexOf("Valeur");
  var colQuantite = entetes.indexOf("Quantité");

  // On prépare uniquement les nouvelles valeurs pour la colonne Quantité
  var majColonne = [];

  for (var i = 1; i < valeurs.length; i++) {
    var nom = valeurs[i][colValeur];
    var item = data.find(d => d.nom === nom);

    if (item) {
      majColonne.push([item.montant]); // remplace directement
    } else {
      majColonne.push([valeurs[i][colQuantite]]); // garde l’existant
    }
  }

  // On écrit uniquement dans la colonne Quantité
  var plageColonne = plage.offset(1, colQuantite, majColonne.length, 1);
  plageColonne.setValues(majColonne);
}

// PEA
// MONTANT
// Ouvre la fenêtre HTML pour saisir les montants
function Montant_PEA() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_PEA");
  if (!plage) {
    SpreadsheetApp.getUi().alert("Plage nommée CTO introuvable !");
    return;
  }

  var valeurs = plage.getValues();
  var entetes = valeurs[0];
  var colValeur = entetes.indexOf("Valeur");

  // Récupère la liste des valeurs
  var listeValeurs = [];
  for (var i = 1; i < valeurs.length; i++) {
    listeValeurs.push(valeurs[i][colValeur]);
  }

  // Prépare le template HTML
  var template = HtmlService.createTemplateFromFile("PEA_montant");
  template.valeurs = listeValeurs;
  var page = template.evaluate().setWidth(400).setHeight(400);
  SpreadsheetApp.getUi().showModalDialog(page, "Actualisation total achat");
}

// Fonction appelée depuis le formulaire HTML
function appliquer_montant_PEA(data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_PEA");
  if (!plage) throw new Error("Plage PEA introuvable !");

  var valeurs = plage.getValues();
  var entetes = valeurs[0]; 
  var colValeur = entetes.indexOf("Valeur");
  var colTotal = entetes.indexOf("Total achat");

  // On va stocker uniquement les nouvelles valeurs de la colonne "Total achat"
  var majColonne = [];

  for (var i = 1; i < valeurs.length; i++) {
    var nom = valeurs[i][colValeur];
    var item = data.find(d => d.nom === nom);

    if (item) {
      majColonne.push([item.montant]); // remplace
    } else {
      majColonne.push([valeurs[i][colTotal]]); // garde l’existant
    }
  }

  // On écrit seulement dans la colonne "Total achat"
  var plageColonne = plage.offset(1, colTotal, majColonne.length, 1);
  plageColonne.setValues(majColonne);
}

// QUANTITE
// Ouvre la fenêtre HTML pour saisir les montants
function Quantite_PEA() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_PEA");
  if (!plage) {
    SpreadsheetApp.getUi().alert("Plage nommée PEA introuvable !");
    return;
  }

  var valeurs = plage.getValues();
  var entetes = valeurs[0];
  var colValeur = entetes.indexOf("Valeur");

  // Récupère la liste des valeurs
  var listeValeurs = [];
  for (var i = 1; i < valeurs.length; i++) {
    listeValeurs.push(valeurs[i][colValeur]);
  }

  // Prépare le template HTML
  var template = HtmlService.createTemplateFromFile("PEA_quantite");
  template.valeurs = listeValeurs;
  var page = template.evaluate().setWidth(400).setHeight(400);
  SpreadsheetApp.getUi().showModalDialog(page, "Actualisation quantité");
}

// Fonction appelée depuis le formulaire HTML
function appliquer_quantite_PEA(data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_PEA");
  if (!plage) throw new Error("Plage PEA introuvable !");

  var valeurs = plage.getValues();
  var entetes = valeurs[0]; 
  var colValeur = entetes.indexOf("Valeur");
  var colQuantite = entetes.indexOf("Quantité");

  // On prépare uniquement les nouvelles valeurs pour la colonne Quantité
  var majColonne = [];

  for (var i = 1; i < valeurs.length; i++) {
    var nom = valeurs[i][colValeur];
    var item = data.find(d => d.nom === nom);

    if (item) {
      majColonne.push([item.montant]); // remplace directement
    } else {
      majColonne.push([valeurs[i][colQuantite]]); // garde l’existant
    }
  }

  // On écrit uniquement dans la colonne Quantité
  var plageColonne = plage.offset(1, colQuantite, majColonne.length, 1);
  plageColonne.setValues(majColonne);
}



// PEE
// MONTANT
// Ouvre la fenêtre HTML pour saisir les montants
function Montant_PEE() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_PEE");
  if (!plage) {
    SpreadsheetApp.getUi().alert("Plage nommée PEE introuvable !");
    return;
  }

  var valeurs = plage.getValues();
  var entetes = valeurs[0];
  var colValeur = entetes.indexOf("Valeur");

  // Récupère la liste des valeurs
  var listeValeurs = [];
  for (var i = 1; i < valeurs.length; i++) {
    listeValeurs.push(valeurs[i][colValeur]);
  }

  // Prépare le template HTML
  var template = HtmlService.createTemplateFromFile("PEE_montant");
  template.valeurs = listeValeurs;
  var page = template.evaluate().setWidth(400).setHeight(400);
  SpreadsheetApp.getUi().showModalDialog(page, "Actualisation total achat");
}

// Fonction appelée depuis le formulaire HTML
function appliquer_montant_PEE(data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_PEE");
  if (!plage) throw new Error("Plage PEE introuvable !");

  var valeurs = plage.getValues();
  var entetes = valeurs[0]; 
  var colValeur = entetes.indexOf("Valeur");
  var colTotal = entetes.indexOf("Total achat");

  // On va stocker uniquement les nouvelles valeurs de la colonne "Total achat"
  var majColonne = [];

  for (var i = 1; i < valeurs.length; i++) {
    var nom = valeurs[i][colValeur];
    var item = data.find(d => d.nom === nom);

    if (item) {
      majColonne.push([item.montant]); // remplace
    } else {
      majColonne.push([valeurs[i][colTotal]]); // garde l’existant
    }
  }

  // On écrit seulement dans la colonne "Total achat"
  var plageColonne = plage.offset(1, colTotal, majColonne.length, 1);
  plageColonne.setValues(majColonne);
}

// PRIX
// Ouvre la fenêtre HTML pour saisir les montants
function Prix_PEE() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_PEE");
  if (!plage) {
    SpreadsheetApp.getUi().alert("Plage nommée PEE introuvable !");
    return;
  }

  var valeurs = plage.getValues();
  var entetes = valeurs[0];
  var colValeur = entetes.indexOf("Valeur");

  // Récupère la liste des valeurs
  var listeValeurs = [];
  for (var i = 1; i < valeurs.length; i++) {
    listeValeurs.push(valeurs[i][colValeur]);
  }

  // Prépare le template HTML
  var template = HtmlService.createTemplateFromFile("PEE_prix");
  template.valeurs = listeValeurs;
  var page = template.evaluate().setWidth(400).setHeight(400);
  SpreadsheetApp.getUi().showModalDialog(page, "Actualisation quantité");
}

// Fonction appelée depuis le formulaire HTML
function appliquer_prix_PEE(data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_PEE");
  if (!plage) throw new Error("Plage PEE introuvable !");

  var valeurs = plage.getValues();
  var entetes = valeurs[0]; 
  var colValeur = entetes.indexOf("Valeur");
  var colTotal = entetes.indexOf("Montant");

  // On va stocker uniquement les nouvelles valeurs de la colonne "Total achat"
  var majColonne = [];

  for (var i = 1; i < valeurs.length; i++) {
    var nom = valeurs[i][colValeur];
    var item = data.find(d => d.nom === nom);

    if (item) {
      majColonne.push([item.montant]); // remplace
    } else {
      majColonne.push([valeurs[i][colTotal]]); // garde l’existant
    }
  }

  // On écrit seulement dans la colonne "Total achat"
  var plageColonne = plage.offset(1, colTotal, majColonne.length, 1);
  plageColonne.setValues(majColonne);
}


// CRYPTO
// MONTANT
// Fonction qui ouvre le formulaire HTML
function Montant_CRYPTO() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_CRYPTO");
  if (!plage) {
    SpreadsheetApp.getUi().alert("Plage nommée CRYPTO introuvable !");
    return;
  }

  var valeurs = plage.getValues();
  var entetes = valeurs[0];
  var colValeur = entetes.indexOf("Valeur");

  // Récupère la liste des valeurs (noms des crypto)
  var listeValeurs = [];
  for (var i = 1; i < valeurs.length; i++) {
    listeValeurs.push(valeurs[i][colValeur]);
  }

  // Prépare le template HTML
  var template = HtmlService.createTemplateFromFile("CRYPTO_montant");
  template.valeurs = listeValeurs;
  var page = template.evaluate().setWidth(400).setHeight(400);
  SpreadsheetApp.getUi().showModalDialog(page, "Actualisation total achat");
}

// Fonction appelée depuis le formulaire HTML pour mettre à jour "Total achat"
function appliquer_montant_CRYPTO(data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_CRYPTO");
  if (!plage) throw new Error("Plage CRYPTO introuvable !");

  var valeurs = plage.getValues();
  var entetes = valeurs[0]; 
  var colValeur = entetes.indexOf("Valeur");
  var colTotal = entetes.indexOf("Total achat");

  var majColonne = [];

  for (var i = 1; i < valeurs.length; i++) {
    var nom = valeurs[i][colValeur]; // garde la valeur initiale
    var totalActuel = valeurs[i][colTotal] || 0; // récupère le total actuel ou 0
    var item = data.find(d => d.nom === nom);

    if (item && item.montant != null) {
      // Additionne le montant du formulaire au total existant
      majColonne.push([totalActuel + item.montant]);
    } else {
      // garde l’existant si pas de nouvelle valeur
      majColonne.push([totalActuel]);
    }
  }

  // Écriture uniquement dans la colonne "Total achat"
  var plageColonne = plage.offset(1, colTotal, majColonne.length, 1);
  plageColonne.setValues(majColonne);
}




// QUANTITE
// Ouvre la fenêtre HTML pour saisir les montants
// Fonction qui ouvre le formulaire HTML
function Quantite_CRYPTO() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_CRYPTO");
  if (!plage) {
    SpreadsheetApp.getUi().alert("Plage nommée CRYPTO introuvable !");
    return;
  }

  var valeurs = plage.getValues();
  var entetes = valeurs[0];
  var colValeur = entetes.indexOf("Valeur");

  // Récupère la liste des valeurs (noms des crypto)
  var listeValeurs = [];
  for (var i = 1; i < valeurs.length; i++) {
    listeValeurs.push(valeurs[i][colValeur]);
  }

  // Prépare le template HTML
  var template = HtmlService.createTemplateFromFile("CRYPTO_quantite");
  template.valeurs = listeValeurs;
  var page = template.evaluate().setWidth(400).setHeight(400);
  SpreadsheetApp.getUi().showModalDialog(page, "Actualisation quantite");
}

// Fonction appelée depuis le formulaire HTML pour mettre à jour "Total achat"
function appliquer_quantite_CRYPTO(data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_CRYPTO");
  if (!plage) throw new Error("Plage CRYPTO introuvable !");

  var valeurs = plage.getValues();
  var entetes = valeurs[0]; 
  var colValeur = entetes.indexOf("Valeur");
  var colTotal = entetes.indexOf("Quantite");

  var majColonne = [];

  for (var i = 1; i < valeurs.length; i++) {
    var nom = valeurs[i][colValeur]; // garde la valeur initiale
    var totalActuel = valeurs[i][colTotal] || 0; // récupère le total actuel ou 0
    var item = data.find(d => d.nom === nom);

    if (item && item.montant != null) {
      // Additionne le montant du formulaire au total existant
      majColonne.push([totalActuel + item.montant]);
    } else {
      // garde l’existant si pas de nouvelle valeur
      majColonne.push([totalActuel]);
    }
  }

  // Écriture uniquement dans la colonne "Total achat"
  var plageColonne = plage.offset(1, colTotal, majColonne.length, 1);
  plageColonne.setValues(majColonne);
}



// OR
// MONTANT
// Ouvre la fenêtre HTML pour saisir les montants
function Montant_OR() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_OR");
  if (!plage) {
    SpreadsheetApp.getUi().alert("Plage nommée OR introuvable !");
    return;
  }

  var valeurs = plage.getValues();
  var entetes = valeurs[0];
  var colValeur = entetes.indexOf("Valeur");

  // Récupère la liste des valeurs
  var listeValeurs = [];
  for (var i = 1; i < valeurs.length; i++) {
    listeValeurs.push(valeurs[i][colValeur]);
  }

  // Prépare le template HTML
  var template = HtmlService.createTemplateFromFile("OR_montant");
  template.valeurs = listeValeurs;
  var page = template.evaluate().setWidth(400).setHeight(400);
  SpreadsheetApp.getUi().showModalDialog(page, "Actualisation total achat");
}

// Fonction appelée depuis le formulaire HTML
function appliquer_montant_OR(data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_OR");
  if (!plage) throw new Error("Plage OR introuvable !");

  var valeurs = plage.getValues();
  var entetes = valeurs[0]; 
  var colValeur = entetes.indexOf("Valeur");
  var colTotal = entetes.indexOf("Total achat");

  // On va stocker uniquement les nouvelles valeurs de la colonne "Total achat"
  var majColonne = [];

  for (var i = 1; i < valeurs.length; i++) {
    var nom = valeurs[i][colValeur];
    var item = data.find(d => d.nom === nom);

    if (item) {
      majColonne.push([item.montant]); // remplace
    } else {
      majColonne.push([valeurs[i][colTotal]]); // garde l’existant
    }
  }

  // On écrit seulement dans la colonne "Total achat"
  var plageColonne = plage.offset(1, colTotal, majColonne.length, 1);
  plageColonne.setValues(majColonne);
}

// QUANTITE
// Ouvre la fenêtre HTML pour saisir les montants
function Quantite_OR() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_OR");
  if (!plage) {
    SpreadsheetApp.getUi().alert("Plage nommée OR introuvable !");
    return;
  }

  var valeurs = plage.getValues();
  var entetes = valeurs[0];
  var colValeur = entetes.indexOf("Valeur");

  // Récupère la liste des valeurs
  var listeValeurs = [];
  for (var i = 1; i < valeurs.length; i++) {
    listeValeurs.push(valeurs[i][colValeur]);
  }

  // Prépare le template HTML
  var template = HtmlService.createTemplateFromFile("OR_quantite");
  template.valeurs = listeValeurs;
  var page = template.evaluate().setWidth(400).setHeight(400);
  SpreadsheetApp.getUi().showModalDialog(page, "Actualisation quantité");
}

// Fonction appelée depuis le formulaire HTML
function appliquer_quantite_OR(data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var plage = ss.getRangeByName("lst_OR");
  if (!plage) throw new Error("Plage OR introuvable !");

  var valeurs = plage.getValues();
  var entetes = valeurs[0]; 
  var colValeur = entetes.indexOf("Valeur");
  var colTotal = entetes.indexOf("Quantité");

  for (var i = 1; i < valeurs.length; i++) {
    var nom = valeurs[i][colValeur];
    var item = data.find(d => d.nom === nom);
    if (item) {
      valeurs[i][colTotal] += item.montant; // ajoute au total existant
    }
  }

  plage.setValues(valeurs);
}
