const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const Product = require('../models/Product');

const parseCsvToDb = () => {
  return new Promise((resolve, reject) => {
    const filePath = path.join(__dirname, '../../product.csv');
    const parsedProducts = [];

    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (data) => {
        const name = `${data['SKU Size']} - ${data['Case Configuration']}`;
        const priceRaw = data['Wholesale Case Price'];
        const stockRaw = data['Stock Available'];
        
        const priceMatch = String(priceRaw).match(/\d+/);
        const price = priceMatch ? parseInt(priceMatch[0], 10) : 0;
        
        const stockMatch = String(stockRaw).match(/\d+/);
        const stock = stockMatch ? parseInt(stockMatch[0], 10) : 0;

        parsedProducts.push({
          name,
          description: `Wholesale ${data['Case Configuration']}. MSRP: ${data['Individual MRP']}`,
          price,
          stock,
          category: data['Category'] || 'General',
          image: data['Image URL'] || 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=200'
        });
      })
      .on('end', async () => {
        if (parsedProducts.length > 0) {
          try {
            for (let p of parsedProducts) {
              await Product.findOneAndUpdate(
                { name: p.name }, 
                { $set: p }, 
                { upsert: true, new: true }
              );
            }
            // Delete any legacy seeded products that don't match the names from the CSV
            const csvNames = parsedProducts.map(p => p.name);
            await Product.deleteMany({ name: { $nin: csvNames } });

            console.log(`[CSV-Parser] Successfully synced ${parsedProducts.length} products to DB.`);
            resolve();
          } catch (error) {
            console.error('[CSV-Parser] Error updating DB:', error);
            reject(error);
          }
        }
      })
      .on('error', (err) => {
        console.error('[CSV-Parser] Error reading CSV:', err);
        reject(err);
      });
  });
};

module.exports = parseCsvToDb;
