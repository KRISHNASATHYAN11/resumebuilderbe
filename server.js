const jsonServer = require("json-server");
// import jsonserver

// create server
const server = jsonServer.create();

//  middleware  for  configs; like json parsing, stringify ,  resource sharing between orgins etc

const middleware = jsonServer.defaults();
// path to database
const route = jsonServer.router("db.json");
// tell server to use middleware and server
server.use(middleware);
server.use(route);

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log("server is successfully running in", PORT);
});
