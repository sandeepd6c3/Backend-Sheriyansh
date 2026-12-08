// Starts the server 
const app = require("./src/app")
const connect = require("./src/db/db")
const chalk = require('chalk');

connect();

app.listen(3000,()=>{
  console.log(chalk.cyan.underline('Server running on http://localhost:3000'));
    
})
