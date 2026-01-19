//json-server
const jsonServer = require('json-server')

//retuern an express server to perform CRUD operations
const server = jsonServer.create()

//returns middlewares used by json server
const middlewares = jsonServer.defaults()
//middlewares - json parsing, cors

const route =jsonServer.router('db.json')

server.use(middlewares)
server.use(route)

//port

const PORT =3000 || process.env.PORT

//server listens port

server.listen(PORT,()=>{
    console.log(`server is listening to ${PORT}`)
})
