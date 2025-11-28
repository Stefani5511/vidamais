const db = require("../data/connection");

const buscarConsultas = async (req, res) => {
    const idConsulta = req.params.id;
    const consulta = await db.query("SELECT * FROM consultas WHERE id = " + idConsulta);
    res.json(consulta[0][0]).end();
}

const listarConsultas = async (req, res) => {
    const listar = await db.query("SELECT * FROM consulta");
    res.json(listar[0]).end();
};

const cadastrarConsulta = async (req, res) => {
    const { id, id_paciente, id_medico, data, hora, status  } = req.body;
    
    const novaconsulta = await db.query("INSERT INTO consultas VALUES (DEFAULT, ?, ?, ?, ?, ?);" [id_paciente, id_medico, data, hora, status]);

    res.send({
        id: novaconsulta[0].insertId,
        id_paciente: id_paciente[0].insertId,
        id_medico: id_medico[0].insertId,
        data: data,
        hora: hora,
        status: status
    }).end();

};

module.exports = {
    buscarConsultas,
    listarConsultas,
    cadastrarConsulta
}