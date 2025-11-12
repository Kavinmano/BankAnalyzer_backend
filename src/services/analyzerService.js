const fs = require('fs');
const csv = require('csv-parser');

async function processCSV(filePath) {
  return new Promise((resolve, reject) => {
    let data = [];

    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (row) => data.push(row))
      .on('end', () => {

        let totalIncome = 0;
        let totalExpense = 0;
        let categories = {};
        let recurring = {};

        data.forEach(t => {
          const amount = Number(t.Amount);

          if (t.Type.toUpperCase() === "CREDIT") {
            totalIncome += amount;
          } else {
            totalExpense += amount;

            // Category detection
            categorize(t.Description, amount, categories);

            // Recurring detection
            recurring[t.Description] = (recurring[t.Description] || 0) + 1;
          }
        });

        resolve({
          totalIncome,
          totalExpense,
          netSavings: totalIncome - totalExpense,
          categories: sortCategories(categories),
          recurring: Object.entries(recurring)
            .filter(([_, count]) => count >= 2)
            .map(([desc, count]) => ({ description: desc, occurrences: count }))
        });
      })
      .on('error', reject);
  });
}

function categorize(desc, amount, categories) {
  const lower = desc.toLowerCase();

  if (lower.includes("swiggy") || lower.includes("zomato"))
    addCat("Food", amount, categories);
  else if (lower.includes("netflix") || lower.includes("prime"))
    addCat("Entertainment", amount, categories);
  else if (lower.includes("electricity") || lower.includes("bill"))
    addCat("Utilities", amount, categories);
  else
    addCat("Others", amount, categories);
}

function addCat(cat, amount, categories) {
  categories[cat] = (categories[cat] || 0) + amount;
}

function sortCategories(categories) {
  return Object.entries(categories)
    .sort((a, b) => b[1] - a[1])     // high to low
    .slice(0, 5)                     // top 5
    .map(([cat, amt]) => ({ category: cat, amount: amt }));
}

module.exports = { processCSV };
