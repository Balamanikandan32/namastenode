const express = require("express");

const PORT_NUMBER = 5000;

const app = express();

app.use("/admin", (req, res) => {
  console.log("Any api call for the path with prefix/admin is called");
  res.send(
    "The response is come from app.use for any path with prefix of /admin of all http method",
  );
});

// app.use((req, res) => {
//   console.log("Any api call this is called");
//   res.send("The response is come form app.use");
// });

app.all("/user", (req, res) => {
  console.log("The api for /user for all methods");
  res.send("Response sent for path /user using all instance(app.all)");
});

app.get("/user", (req, res) => {
  console.log("The api for /user for get methods");
  res.send("Response sent for path /user with http method of get");
  console.log(
    "This is function so think in term of function, even though response is sent. The function can executed after sending resposne",
  );
});

app.get("/user", (req, res) => {
  console.log("The api for /user for get methods (this is 2nd handler)");
  res.send(
    "Response sent for path /user with http method of get(this is 2nd handler)",
  );
});

app.post("/user", (req, res) => {
  console.log("The api for /user for post methods");
  res.send("Response sent for path /user with http method of post");
});

app.patch("/student/:studentId", (req, res) => {
  console.log("To define, get dynamic route and get query");
  console.log("Get dynamic route", req.params);
  console.log("Get query params", req.query);
  // Here you are not sendin the response, so the client wait fr certain time and exit and return as timeout error
});

app.listen(PORT_NUMBER, () => {
  console.log(`The Server is listenig on the Port Number ${PORT_NUMBER}`);
});
