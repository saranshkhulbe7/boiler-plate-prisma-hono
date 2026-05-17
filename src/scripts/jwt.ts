import jwt from "jsonwebtoken";

const SECRET_KEY = "secret";
const JWT_EXPIRES_IN = "7d";
const data = { id: "saransh123" };
const signedToken = jwt.sign(data, SECRET_KEY, {
  expiresIn: JWT_EXPIRES_IN,
});

// const verifyResult = jwt.verify(signedToken, SECRET_KEY);

console.log("signed token:", signedToken);
// console.log("verify result:", verifyResult);
