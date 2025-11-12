import { loginUser } from "../src/controllers/user.controller.js";
import supertest from "supertest";
import mongoose from "mongoose";
import { userModel } from "../src/models/users.model.js";
import bcrypt from "bcryptjs";
import app from "../app.js";


// 2. desarrollo

describe("prueba función login...", ()=>{

// configuración global
const testUser = {
    fullName: "pepita",
    email: "pepita@gmail.com",
    password:"123"
}

// antes de cada caso de prueba
beforeEach(async ()=>{
    await userModel.deleteMany({});
});

// al final de todos los casos de prueba
afterAll(async ()=>{
    await mongoose.connection.close();
});

// los casos de prueba
// 1. Caso exitoso de inicio de sesión
it("Deberia iniciarse sesión correctamente con credenciales válidas", async ()=>{

    const codedPassword = await bcrypt.hash(testUser.password, 10); // encriptar la contraseña
    await userModel.create({...testUser, password:codedPassword}); // nos guardamos el usuario de pruebas

    const response = await supertest(app).post("/IniciarSesion").send({
        emailLogin: "pepita@gmail.com",
        passwordLogin: "123"
    });

    expect(response.statusCode).toBe(200)
});

// 2. Caso de error: por usuario no registrado
it("No deberia iniciarse sesión correctamente, correo inválido", async ()=>{

    const codedPassword = await bcrypt.hash(testUser.password, 10); // encriptar la contraseña
    await userModel.create({...testUser, password:codedPassword}); // nos guardamos el usuario de pruebas

    const response = await supertest(app).post("/IniciarSesion").send({
        emailLogin: "carlitos@gmail.com",
        passwordLogin: "123"
    });

    expect(response.statusCode).toBe(404)
});


// 3. Caso de error: por usuario con contraseña incorrecta
it("No deberia iniciarse sesión correctamente, contraseña inválida", async ()=>{

    const codedPassword = await bcrypt.hash(testUser.password, 10); // encriptar la contraseña
    await userModel.create({...testUser, password:codedPassword}); // nos guardamos el usuario de pruebas

    const response = await supertest(app).post("/IniciarSesion").send({
        emailLogin: "pepita@gmail.com",
        passwordLogin: "123456"
    });

    expect(response.statusCode).toBe(401)
});
})