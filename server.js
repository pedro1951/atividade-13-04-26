import env from './configu/env.js';
import app from "./app.js";

app.listen(env.port, () => {
console.log(`Servidor rodando na porta ${env.port}`)
    
})
