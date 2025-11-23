import server from './server'
import  Colors  from 'colors'

const port = process.env.PORT || 4000

server.listen(port, () => {
    console.log(Colors.cyan.bold(`REST API Funcionando en el puerto ${port}`))
})