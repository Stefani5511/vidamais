const validaCardiologia = (req, res, next) => {
    const cargo = req.headers['user'].cargo;

    if(cargo === "CARDIOLOGIA") {
        next();
    }else {
        res.status(401).send("Sem nivel de acesso").end();
    }
};

const validaClinicoGeral= (req, res, next) => {
    const cargo = req.headers['user'].cargo;

    if(cargo === "CLINICO GERAL") {
        next();
    }else {
        res.status(401).send("Sem nivel de acesso").end();
    }
};

const validaOrtopedia = (req, res, next) => {
    const cargo = req.headers['user'].cargo;

    if(cargo === "Ortopedia") {
        next(); 
    }else {
        res.status(401).send("Sem nivel de acesso").end();
    }
};

module.exports = {
    validaCardiologia,
    validaClinicoGeral,
    validaOrtopedia
}