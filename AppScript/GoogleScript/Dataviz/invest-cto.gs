function historiserAvg7() {

  const spreadsheet =
    SpreadsheetApp.getActiveSpreadsheet();

  const listeSheet =
    spreadsheet.getSheetByName("Liste");

  const refSheet =
    spreadsheet.getSheetByName("Referentiel IDs");


  if (!listeSheet || !refSheet) {
    throw new Error(
      'Feuille "Liste" ou "Referentiel IDs" introuvable.'
    );
  }


  // ==========================================
  // CONFIGURATION
  // ==========================================

  const LISTE_FIRST_ROW = 5;
  const LISTE_ID_COLUMN = 114; // DJ

  const REF_FIRST_ROW = 5;
  const REF_ID_COLUMN = 33;    // AG
  const REF_AVG7_COLUMN = 37;  // AK

  const HISTORY_HEADER_ROW = 4;
  const HISTORY_FIRST_ROW = 5;

  const HISTORY_COLUMN = 39;   // AM
  const HISTORY_COLUMNS = 3;   // AM:AO

  const RETENTION_DAYS = 8;


  // ==========================================
  // 1. IDs réellement sélectionnés dans Liste!DJ
  // ==========================================

  const listeLastRow =
    listeSheet.getLastRow();


  if (listeLastRow < LISTE_FIRST_ROW) {
    return;
  }


  const selectedIds = new Set(

    listeSheet
      .getRange(
        LISTE_FIRST_ROW,
        LISTE_ID_COLUMN,
        listeLastRow - LISTE_FIRST_ROW + 1,
        1
      )
      .getValues()
      .flat()
      .filter(value =>
        value !== "" &&
        value !== null &&
        value !== "N/A"
      )
      .map(value =>
        String(value).trim()
      )

  );


  if (selectedIds.size === 0) {
    return;
  }


  // ==========================================
  // 2. Lecture Id + Avg7 du référentiel
  // ==========================================

  const refLastRow =
    refSheet.getLastRow();


  const refData =
    refSheet
      .getRange(
        REF_FIRST_ROW,
        REF_ID_COLUMN,
        refLastRow - REF_FIRST_ROW + 1,
        5 // AG:AK
      )
      .getValues();


  const avg7ById =
    new Map();


  refData.forEach(row => {

    const id =
      String(row[0]).trim();

    const avg7 =
      row[4];


    if (id) {

      avg7ById.set(
        id,
        avg7
      );

    }

  });


  // ==========================================
  // 3. Date du snapshot
  // ==========================================

  const today =
    new Date();

  today.setHours(
    0,
    0,
    0,
    0
  );


  // ==========================================
  // 4. Snapshot uniquement des IDs sélectionnés
  // ==========================================

  const snapshotRows = [];


  selectedIds.forEach(id => {

    if (!avg7ById.has(id)) {
      return;
    }


    snapshotRows.push([
      today,
      Number(id),
      avg7ById.get(id)
    ]);

  });


  // ==========================================
  // 5. Headers
  // ==========================================

  const headers = [
    "Date",
    "Id",
    "Avg 7 days"
  ];


  refSheet
    .getRange(
      HISTORY_HEADER_ROW,
      HISTORY_COLUMN,
      1,
      HISTORY_COLUMNS
    )
    .setValues([
      headers
    ]);


  // ==========================================
  // 6. Lecture historique existant
  // ==========================================

  const lastRow =
    refSheet.getLastRow();


  let existingHistory = [];


  if (lastRow >= HISTORY_FIRST_ROW) {

    existingHistory =
      refSheet
        .getRange(
          HISTORY_FIRST_ROW,
          HISTORY_COLUMN,
          lastRow - HISTORY_FIRST_ROW + 1,
          HISTORY_COLUMNS
        )
        .getValues()

        .filter(row =>
          row[0] !== ""
        );

  }


  // ==========================================
  // 7. Date limite = aujourd'hui - 10 jours
  // ==========================================

  const cutoffDate =
    new Date(today);

  cutoffDate.setDate(
    cutoffDate.getDate() -
    RETENTION_DAYS
  );


  // ==========================================
  // 8. Nettoyage historique
  // ==========================================
  //
  // - suppression des données > 10 jours
  // - suppression du snapshot d'aujourd'hui
  //   s'il existe déjà
  //
  // Cela permet de relancer la fonction
  // sans créer de doublons.
  // ==========================================

  const preservedHistory =
    existingHistory.filter(row => {

      const date =
        row[0];

      if (!(date instanceof Date)) {
        return false;
      }


      const historyDate =
        new Date(date);

      historyDate.setHours(
        0,
        0,
        0,
        0
      );


      // Trop ancien
      if (historyDate < cutoffDate) {
        return false;
      }


      // Snapshot d'aujourd'hui :
      // on le remplace
      if (
        historyDate.getTime() ===
        today.getTime()
      ) {
        return false;
      }


      return true;

    });


  // ==========================================
  // 9. Nouvel historique
  // ==========================================

  const finalHistory = [
    ...preservedHistory,
    ...snapshotRows
  ];


  // ==========================================
  // 10. Tri par date puis Id
  // ==========================================

  finalHistory.sort((a, b) => {

    const dateDiff =
      new Date(a[0]) -
      new Date(b[0]);

    if (dateDiff !== 0) {
      return dateDiff;
    }

    return Number(a[1]) -
           Number(b[1]);

  });


  // ==========================================
  // 11. Nettoyage AM5:AO
  // ==========================================

  if (lastRow >= HISTORY_FIRST_ROW) {

    refSheet
      .getRange(
        HISTORY_FIRST_ROW,
        HISTORY_COLUMN,
        lastRow - HISTORY_FIRST_ROW + 1,
        HISTORY_COLUMNS
      )
      .clearContent();

  }


  // ==========================================
  // 12. Réécriture historique
  // ==========================================

  if (finalHistory.length > 0) {

    refSheet
      .getRange(
        HISTORY_FIRST_ROW,
        HISTORY_COLUMN,
        finalHistory.length,
        HISTORY_COLUMNS
      )
      .setValues(
        finalHistory
      );


    refSheet
      .getRange(
        HISTORY_FIRST_ROW,
        HISTORY_COLUMN,
        finalHistory.length,
        1
      )
      .setNumberFormat(
        "dd/mm/yyyy"
      );

  }


  console.log(
    snapshotRows.length +
    " produits historisés."
  );

}