import concurrently from 'concurrently';

concurrently(
   [
      {
         command: 'cd packages/server && npm run dev',
         name: 'server',
         prefixColor: 'cyan',
      },
      {
         command: 'cd packages/client && npm run dev',
         name: 'client',
         prefixColor: 'green',
      },
   ],
   {
      prefix: 'name',
      killOthersOn: ['failure', 'success'],
      restartTries: 3,
   }
).result.then(
   () => {
      console.log('Both server and client have exited successfully.');
   },
   (err) => {
      console.error('An error occurred while running the commands:', err);
   }
);
