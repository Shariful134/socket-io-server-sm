import { server } from "./app";
import config from "./app/config";

server.listen(config.port, () => {
  console.log('server running at http://localhost:3000');
});