const Hapi = require('@hapi/hapi');
const path = require('path');
const routes = require('./routes');

const init = async () => {
  const server = Hapi.server({
    port: 3000,
    host: 'localhost',
    routes: {
      cors: {
        origin: ['*'],
      },
    },
  });

  await server.register(require('@hapi/inert'));

  server.route(routes);

  server.route({
    method: 'GET',
    path: '/{any*}',
    handler: {
      directory: {
        path: path.resolve(__dirname, '../..'),
        listing: false,
        index: ['index.html']
      }
    }
  });

  await server.start();
  console.log(`Server berjalan pada ${server.info.uri}`);
};

init();