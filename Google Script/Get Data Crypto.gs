function majCrypto() {
  var apiKey = 'bf58e26f-cd9b-4aae-ba85-0b39e2fa1fe3';
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Liste");

  // On lit la colonne Y à partir de AB7
  var symbolsRange = sheet.getRange("AB7:AB");
  var symbols = symbolsRange.getValues().flat().filter(String); // enlève les vides

  if (symbols.length === 0) {
    SpreadsheetApp.getUi().alert("Aucun symbole trouvé à partir de AB7 !");
    return;
  }

  var symbolsList = symbols.join(",");
  var url = 'https://pro-api.coinmarketcap.com/v1/cryptocurrency/quotes/latest?symbol=' + symbolsList + '&convert=USD';

  var options = {
    'method': 'get',
    'headers': { 'X-CMC_PRO_API_KEY': apiKey }
  };

  var response = UrlFetchApp.fetch(url, options);
  var json = JSON.parse(response.getContentText());
  var data = json.data;

  // On prépare les résultats (Nom, Prix, %24h)
  var output = [];
  symbols.forEach(function (symbol) {
    if (data[symbol]) {
      var coin = data[symbol];
      var quote = coin.quote.USD;
      output.push([quote.price, quote.percent_change_24h]);
    } else {
      output.push(["Introuvable", "", ""]);
    }
  });

  // On écrit les résultats à partir de la colonne AB7
  var targetRange = sheet.getRange(7, 29, output.length, output[0].length); // col 26 = Z
  targetRange.setValues(output);
}
