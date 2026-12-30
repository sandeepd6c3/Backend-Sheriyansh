const mongoose = require("mongoose")
const chalk = require("chalk")

const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

// Your existing imports and mongoose.connect(...) below

async function connectdb() {
    await mongoose.connect("mongodb+srv://yt:xRpNom4W5ja4R5pn@cluster0.nshliwj.mongodb.net/sandeep")


    console.log(chalk.yellow.bold('DB Connected Successfully!'));
    
}

module.exports = connectdb 