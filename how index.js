[1mdiff --cc index.js[m
[1mindex ce4b916,e08f59f..0000000[m
[1m--- a/index.js[m
[1m+++ b/index.js[m
[36m@@@ -1,8 -1,9 +1,10 @@@[m
  import express from 'express'[m
  import connectToDatabase  from './utility/dbConnect.js'[m
  import userRouter from "./routes/user.route.js"[m
[31m- import dotenv from "dotenv";[m
[31m- dotenv.config();[m
[31m -import cors from 'cors';[m
[32m+ [m
[32m+ [m
[32m++import cors from 'cors';[m
[32m++[m
  const server = express()[m
  //json support[m
  server.use(express.json())[m
