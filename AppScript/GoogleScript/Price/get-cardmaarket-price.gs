const CONFIG = {

  PRODUCTS_URL:
    "https://downloads.s3.cardmarket.com/productCatalog/productList/products_singles_18.json",

  PRICES_URL:
    "https://downloads.s3.cardmarket.com/productCatalog/priceGuide/price_guide_18.json",

  SHEET_NAME: "Referentiel IDs",
  FILTER_SHEET_NAME: "Liste"
};


const SEARCH_CONFIG = {

  INPUT_SHEET: "Liste",
  DATA_SHEET: "Referentiel IDs",

  SEARCH_COLUMN: 113, // DI = référence / nom
  RESULT_COLUMN: 114, // DJ = IdProduct

  FIRST_ROW: 5,

  // Referentiel IDs
  DATA_FIRST_ROW: 5,     // données à partir de la ligne 5
  DATA_FIRST_COLUMN: 33, // AG

  MAX_RESULTS: 100
};


// ======================================================
// IMPORT CARDMARKET
// ======================================================

function importCardmarket() {

  const spreadsheet =
    SpreadsheetApp.getActiveSpreadsheet();


  // ==========================================
  // 1. Récupération des filtres Liste!DI5:DI
  // ==========================================

  const filterSheet =
    spreadsheet.getSheetByName(
      CONFIG.FILTER_SHEET_NAME
    );

  if (!filterSheet) {

    throw new Error(
      'La feuille "' +
      CONFIG.FILTER_SHEET_NAME +
      '" n\'existe pas.'
    );

  }


  const lastRow =
    filterSheet.getLastRow();


  if (lastRow < 5) {

    throw new Error(
      "Aucune valeur trouvée dans Liste!DI5:DI"
    );

  }


  const filters = filterSheet

    .getRange(
      5,             // Ligne 5
      113,           // DI
      lastRow - 4,
      1
    )

    .getValues()

    .flat()

    .filter(value =>
      value !== "" &&
      value !== null
    )

    .map(value =>
      String(value)
        .trim()
        .toLowerCase()
    );


  if (filters.length === 0) {

    throw new Error(
      "Aucune valeur trouvée dans Liste!DI5:DI"
    );

  }


  // ==========================================
  // 2. Récupération des JSON Cardmarket
  // ==========================================

  const responses =
    UrlFetchApp.fetchAll([
      CONFIG.PRODUCTS_URL,
      CONFIG.PRICES_URL
    ]);


  const productsJson =
    JSON.parse(
      responses[0].getContentText()
    );


  const pricesJson =
    JSON.parse(
      responses[1].getContentText()
    );


  const products =
    productsJson.products || [];


  const prices =
    pricesJson.priceGuides || [];


  // ==========================================
  // 3. Filtrage des produits
  // ==========================================

  const filteredProducts =
    products.filter(product => {

      if (!product.name) {
        return false;
      }


      const productName =
        String(product.name)
          .trim()
          .toLowerCase();


      return filters.some(filter =>
        productName.includes(filter)
      );

    });


  // ==========================================
  // 4. Indexation prix par idProduct
  // ==========================================

  const pricesByProduct =
    new Map();


  prices.forEach(price => {

    pricesByProduct.set(
      String(price.idProduct),
      price
    );

  });


  // ==========================================
  // 5. Jointure Products + Prices
  // ==========================================

  const rows =
    filteredProducts.map(product => {

      const price =
        pricesByProduct.get(
          String(product.idProduct)
        );


      return [

        product.idProduct,

        product.name ?? "N/A",

        getValue(price?.trend),

        getValue(price?.low),

        getValue(price?.avg7)

      ];

    });


  // ==========================================
  // 6. Tri alphabétique sur Name
  // ==========================================

  rows.sort((a, b) =>

    String(a[1]).localeCompare(
      String(b[1]),
      "fr",
      {
        sensitivity: "base",
        numeric: true
      }
    )

  );


  // ==========================================
  // 7. Referentiel IDs
  // ==========================================

  let sheet =
    spreadsheet.getSheetByName(
      CONFIG.SHEET_NAME
    );


  if (!sheet) {

    sheet =
      spreadsheet.insertSheet(
        CONFIG.SHEET_NAME
      );

  }


  // ==========================================
  // 8. Nettoyage ancien import
  //    AG4:AK
  // ==========================================

  const sheetLastRow =
    sheet.getLastRow();


  if (sheetLastRow >= 4) {

    sheet
      .getRange(
        4,                  // AG4
        33,                 // AG
        sheetLastRow - 3,
        5                   // AG:AK
      )
      .clearContent();

  }


  // ==========================================
  // 9. En-têtes
  // ==========================================

  const headers = [
    "Id",
    "Name",
    "Trend",
    "Low",
    "Avg 7 days"
  ];


  const output = [
    headers,
    ...rows
  ];


  // ==========================================
  // 10. Écriture Referentiel IDs!AG4:AK
  // ==========================================

  sheet
    .getRange(
      4,                  // Headers ligne 4
      33,                 // AG
      output.length,
      headers.length
    )
    .setValues(output);

  console.log(
    filteredProducts.length +
    " produits importés sur " +
    products.length +
    " produits Cardmarket."
  );

}


// ======================================================
// GESTION DES VALEURS N/A
// ======================================================

function getValue(value) {

  return value === null ||
         value === undefined
    ? "N/A"
    : value;

}

