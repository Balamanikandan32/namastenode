const express = require("express");
const initialiseDatabase = require("./config/database");
const cookieParser = require("cookie-parser");

const authRouter = require("./routes/auth");
const profileRouter = require("./routes/profile");
const connectioRequestRouter = require("./routes/connetion-request");
const userRouter = require("./routes/user");

const app = express();

const PORT_NUMBER = 5000;

app.use(express.json());
app.use(cookieParser());

app.use("/", authRouter);
app.use("/profile", profileRouter);
app.use("/request", connectioRequestRouter);
app.use("/user", userRouter);

initialiseDatabase()
  .then(() => {
    app.listen(PORT_NUMBER, () => {
      console.log(`The server is listen on the Port Number ${PORT_NUMBER}`);
    });
  })
  .catch((err) => {
    console.log(err);
  });
