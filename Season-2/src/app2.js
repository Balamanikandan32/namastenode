const express = require("express");
const { adminAuth, userAuth } = require("./middleware/auth-middleware");

const app = express();

const PORT_NUMBER = 5000;

// ------------------------------------------------------------------------------
app.use(
  "/faculty",
  (req, res, next) => {
    console.log(
      "Route handler 1 - When the function has process the request and call next() technically it is called middleware",
    );
    next();
  },
  (req, res, next) => {
    console.log("Router handler 2");
    // res.send("Route handler 2");
    next();
  },
  (req, res, next) => {
    console.log("Router handler 3");
    // res.send("Route handler 3");
    next();
  },
  (req, res, next) => {
    console.log("Router handler 4");
    res.send("Route handler 4");
    next();
  },
);

// ------------------------------------------------------------------------------
app.use(
  "/Sample",
  (req, res, next) => {
    console.log("Route handler 1");
    next();
    res.send("Route handler 1");
  },
  (req, res, next) => {
    console.log("Router handler 2");
    res.send("Route handler 2");
  },
);

// ------------------------------------------------------------------------------
app.get(
  "/getUsers",
  [
    (req, res, next) => {
      console.log("Route handler 1");
      next();
    },
  ],
  (req, res, next) => {
    console.log("Route handler 2");
    res.send("Route handler 2");
  },
);

// ------------------------------------------------------------------------------
app.get("/admin/getAllData", (req, res) => {
  const token = "Get from request";
  const isAuthorised = token === "abcdef";
  if (!isAuthorised) {
    res.status(401).send("Unaunthorised User");
  } else {
    res.send("Sent all data");
  }
});

app.delete("/admin/deleteUser", (req, res) => {
  const token = "Get from request";
  const isAuthorised = token === "abcdef";
  if (!isAuthorised) {
    res.status(401).send("Unaunthorised User");
  } else {
    res.send("Delete that user");
  }
});

// Usage of middleware in below - compared the above
app.use("/admin", adminAuth);

app.post("/admin/addUser", (req, res) => {
  res.send("Added the user");
});

app.put("/admin/updateUser", (req, res) => {
  res.send("Updated the user");
});

app.post("/user/login", (req, res) => {
  console.log("user login sucessfully");
  res.send("sucessfull login");
});

app.get("/user/getProfile", userAuth, (req, res) => {
  console.log("gettignn user profile");
  // throw new Error("Radnom error is throw for checking error middleware");
  res.send("send user profile");
});

app.use((err, req, res, next) => {
  if (err) {
    console.log("Error", err);
    res.status(500).send("Something went wrong in server");
  }
});

app.listen(PORT_NUMBER, () => {
  console.log(`The server is listening on the Port number ${PORT_NUMBER})`);
});
