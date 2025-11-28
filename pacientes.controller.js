const db = require("../data/connection");
const { buscarMedicos } = require("./medicos.controller");

const buscarPacientes = async (req, res) => {
    const idPaciente = req.params.id;
    const paciente = await db.query("SELECT * FROM pacientes WHERE id = " + idPaciente);
    res.json(paciente[0][0]).end();
}

const listarPacientes = async (req, res) => {
    const listar = await db.query ("SELECT * FROM paciente");
    res.json(listar[0]).end();
};

const cadastrarPaciente = async (req, res) => {
    const { id, nome, telefone } = req.body;

    const novousuario = await db.query("INSERT INTO usuario VALUES (DEFAULT, ?, ?, ?);", [nome, telefone]);
    
    res.send({
        id: novousuario[0].insertId,
        nome: nome,
        telefone: telefone
    }).end();

};

module.exports = {
    buscarPacientes,
    listarPacientes,
    cadastrarPaciente
}   