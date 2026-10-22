import app from "./src/app/app.js";
import { PORT } from "./src/secrets/secrets.js";

app.listen(PORT, () => {
  console.log(`🛢️  Server is running at PORT:- http://localhost:${PORT}`);
});
