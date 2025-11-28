const db = require("../data/connection");

const buscarMedicos = async (req, res) => {
    const idMedico = req.params.id;
    const medico = await db.query("SELECT * FROM medicos WHERE id = " + idMedico);
    res.json(medico[0][0]).end();
}

const listarMedicos = async (req, res) => {
    const listar = await db.query ("SELECT * FROM medico");
    res.json(listar[0]).end();
};

const cadastrarMedico = async (req, res) => {
    const { id, nome, especialidade } = req.body;

    const novomedico = await db.query("INSERT INTO medicos VALUES (DEFAULT, ?, ?, ?);", [nome, especialidade]); 

    res.send({
        id: novomedico[0].insertId,
        nome: nome,
        especialidade: especialidade
    }).end();
    
};

module.exports = {
    buscarMedicos,
    listarMedicos,
    cadastrarMedico
}