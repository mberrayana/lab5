
import Database from "./src/config/database.js";
// Before app.listen
await Database.connect();
app.listen(PORT, () => {
 console.log(`✨ Professional REST API (with MongoDB)`);
 console.log(`📍 http://localhost:${PORT}`);
 console.log(`💾 Database: MongoDB (Mongoose)\n`);
});
