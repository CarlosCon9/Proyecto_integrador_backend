const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  const authHeader = req.header("Authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ error: "No se proporcionó un token de autenticación." });
  }

  // Extraemos el token del encabezado de autorización. El token es de la forma [Bearer <token>], por lo que separamos el token del prefijo "Bearer " usando el espacio entre ellos como diferenciados.
  const token = authHeader.split(" ")[1];

  try {
    //Se recibie el token y se verifica junto con una frase en las variables de entorno
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified;
    next();
  } catch (error) {
    let message = "Token de autenticación no válido.";
    if (error.name === "TokenExpiredError") {
      message = "El token de autenticación ha expirado.";
    }

    return res.status(400).json({ error: message });
  }
};
module.exports = auth;
