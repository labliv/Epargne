function getYahooPrice(ticker) {
  try {
    var url = "https://query1.finance.yahoo.com/v8/finance/chart/" + ticker;
    var response = UrlFetchApp.fetch(url, {
      'muteHttpExceptions': true,
      'headers': {
        'User-Agent': 'Mozilla/5.0'
      }
    });
    
    var json = JSON.parse(response.getContentText());
    var price = json.chart.result[0].meta.regularMarketPrice;
    
    return price;
  } catch (e) {
    return "Erreur: " + e.toString();
  }
}
