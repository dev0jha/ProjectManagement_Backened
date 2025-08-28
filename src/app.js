import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express ();


// basic configuration
app.use (express.json({limit:"16kb"}))
app.use (express.urlencoded({extended: true ,limits:"16kb"}))
app.use(express.static("public"))

//cookie-parser
app.use(cookieParser());

// CORS configuration
app.use (cors({
  origin:process.env.CORS_ORIGIN?.split(",") || "http://localhost:5123",
  credentials:true,
  methods:["GET","POST","DELETE","PUT","PATCH","OPTIONS"],
  allowedHeaders:["Authorization","Content-Type"]
}))
//  import the routes
import healthCheckRouter from "../src/routes/healthcheck.routes.js"
import authRouter from "../src/routes/auth.routes.js"
app.use("/api/v1/healthcheck", healthCheckRouter)
app.use("/api/v1/auth", authRouter)

app.get('/', (req, res) => {
  res.send('Welcome to basecampyy');
});



export default app;
