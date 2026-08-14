const express = require("express");
const router = express.Router();
const { body, validationResult } = require("express-validator")
 
 
router.get("/", (req, res)=>{
    res.render("pages/index-adm");
})
 
router.get("/adm-cliente", (req, res)=>{
    res.render("pages/adm-cliente");
})
 
router.get("/adm-cliente-novo", (req, res)=>{
    res.render("pages/adm-cliente-novo");
})
 
router.post(
    "/adm-cliente-novo",
    [
        body("nome")
            .trim()
            .notEmpty()
            .withMessage("O nome é obrigatório.")
            .isLength({ min: 2, max: 100 })
            .withMessage("O nome deve ter entre 2 e 100 caracteres.")
            .matches(/^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/)
            .withMessage("O nome deve conter apenas letras e espaços."),
 
        body("cep")
            .trim()
            .notEmpty()
            .withMessage("O CEP é obrigatório.")
            .matches(/^\d{5}-?\d{3}$/)
            .withMessage("Informe um CEP válido."),
 
        body("nomeUsuario")
            .trim()
            .notEmpty()
            .withMessage("O nome de usuário é obrigatório.")
            .isLength({ min: 3, max: 50 })
            .withMessage("O nome de usuário deve ter entre 3 e 50 caracteres."),
 
        body("email")
            .trim()
            .notEmpty()
            .withMessage("O e-mail é obrigatório.")
            .isEmail()
            .withMessage("Coloque um e-mail válido."),
 
        body("senha")
            .notEmpty()
            .withMessage("A senha é obrigatória.")
            .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,}$/)
            .withMessage(
                "A senha deve conter pelo menos 8 caracteres, uma letra maiúscula, uma letra minúscula e um caractere especial."
            ),
 
        body("tipo")
            .isIn(["1", "2"])
            .withMessage("O tipo de usuário deve ser Comum ou Gerente."),
 
        body("status")
            .isIn(["0", "1"])
            .withMessage("O status deve ser Ativo ou Inativo.")
    ],
 
    (req, res) => {
 
        const erros = validationResult(req);
 
        if (!erros.isEmpty()) {
            return res.status(400).send(erros.array());
        }
 
 
        let nome = req.body.nome;
        let cep = req.body.cep;
        let nomeUsuario = req.body.nomeUsuario;
        let email = req.body.email;
        let senha = req.body.senha;
        let tipo = req.body.tipo;
        let status = req.body.status;
 
        res.send("Cliente validado com sucesso!");
    }
);
router.get("/adm-cliente-edit", (req, res)=>{
    res.render("pages/adm-cliente-edit");
})
 
router.get("/adm-cliente-list", (req, res)=>{
    res.render("pages/adm-cliente-list");
})
 
router.get("/adm-cliente-del", (req, res)=>{
    res.render("pages/adm-cliente-del");
})
 
 
 
 
 
 
 
module.exports = router;
 