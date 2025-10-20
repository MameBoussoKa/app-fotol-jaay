import app from "./app.js";
import config from "./config/env.js";

const port = config.PORT || 3003;

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
